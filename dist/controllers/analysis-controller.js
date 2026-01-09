"use strict";
/**
 * Controller de Análise de Extratos
 *
 * Expõe endpoints REST para upload e análise de extratos.
 *
 * DECISÕES DE SEGURANÇA:
 * 1. Arquivos são processados APENAS em memória (buffers)
 * 2. Nenhum arquivo é persistido em disco em nenhum momento
 * 3. Buffers são zerados e descartados explicitamente após processamento
 * 4. Nenhum dado sensível é logado - apenas métricas técnicas (tempo, tamanho, quantidade)
 * 5. Erros internos não expõem stack traces ou detalhes de implementação
 *
 * Essas decisões protegem:
 * - Privacidade do usuário (dados financeiros nunca persistem)
 * - Segurança do servidor (sem arquivos maliciosos em disco)
 * - Conformidade com LGPD (minimização de dados)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAnalysisRoutes = registerAnalysisRoutes;
const index_js_1 = require("../config/index.js");
const index_js_2 = require("../services/index.js");
/**
 * Gera ID único para rastreamento de requisição (sem dados sensíveis)
 */
function generateRequestId() {
    return `req_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 7)}`;
}
/**
 * Registra as rotas de análise
 */
async function registerAnalysisRoutes(app) {
    /**
     * POST /api/analyze
     *
     * Recebe arquivos de extrato (PDF ou CSV) e retorna assinaturas detectadas.
     *
     * FLUXO:
     * 1. Valida Content-Type multipart
     * 2. Processa cada arquivo do FormData
     * 3. Valida tipo e tamanho de cada arquivo
     * 4. Executa análise de assinaturas
     * 5. Limpa buffers da memória
     * 6. Retorna resultado
     */
    app.post('/api/analyze', async (request, reply) => {
        const startTime = Date.now();
        const requestId = generateRequestId();
        // DEBUG: Log da requisição (sem dados sensíveis)
        console.log(`[${requestId}] POST /api/analyze - Iniciando`);
        console.log(`[${requestId}] Content-Type: ${request.headers['content-type'] ?? 'não informado'}`);
        try {
            // Verifica se a request é multipart
            if (!request.isMultipart()) {
                console.warn(`[${requestId}] Erro: Content-Type inválido`);
                return reply.status(400).send({
                    success: false,
                    error: {
                        code: 'INVALID_CONTENT_TYPE',
                        message: 'Content-Type deve ser multipart/form-data',
                        details: {
                            received: request.headers['content-type'] ?? 'não informado',
                            expected: 'multipart/form-data',
                        },
                    },
                });
            }
            // Processa os arquivos do upload com tratamento de erro detalhado
            const uploadResult = await processUploadedFiles(request, requestId);
            // DEBUG: Log de resultado do processamento
            console.log(`[${requestId}] Upload: ${uploadResult.debugInfo.partsReceived} partes, ` +
                `${uploadResult.debugInfo.filesReceived} arquivos, ` +
                `${uploadResult.debugInfo.fieldsReceived} campos, ` +
                `${uploadResult.files.length} válidos, ` +
                `${uploadResult.errors.length} erros`);
            if (uploadResult.files.length === 0) {
                // Mensagem de erro detalhada para ajudar no debug
                const errorMessage = uploadResult.errors.length > 0
                    ? uploadResult.errors.join('; ')
                    : 'Nenhum arquivo recebido. Verifique se está enviando com o campo "files"';
                console.warn(`[${requestId}] Nenhum arquivo válido: ${errorMessage}`);
                return reply.status(400).send({
                    success: false,
                    error: {
                        code: 'NO_FILES',
                        message: 'Nenhum arquivo válido enviado',
                        details: {
                            errors: uploadResult.errors,
                            debug: uploadResult.debugInfo,
                            hint: 'Envie arquivos usando FormData com formData.append("files", file)',
                            allowedTypes: index_js_1.config.upload.allowedExtensions,
                            maxSize: `${index_js_1.config.server.maxFileSize / (1024 * 1024)}MB`,
                            maxFiles: index_js_1.config.server.maxFiles,
                        },
                    },
                });
            }
            // Log de métricas dos arquivos (sem conteúdo sensível)
            uploadResult.files.forEach((f, i) => {
                console.log(`[${requestId}] Arquivo ${i + 1}: ` +
                    `${f.filename} (${(f.content.length / 1024).toFixed(1)}KB, ${f.mimetype})`);
            });
            // Analisa os extratos
            const analysisResult = await (0, index_js_2.analyzeStatements)(uploadResult.files);
            // SEGURANÇA: Limpa buffers da memória explicitamente
            // Defense in depth: sobrescreve com zeros antes de descartar
            secureCleanupFiles(uploadResult.files);
            if (!analysisResult.success) {
                console.warn(`[${requestId}] Análise falhou:`, analysisResult.errors);
                return reply.status(422).send({
                    success: false,
                    error: {
                        code: 'ANALYSIS_FAILED',
                        message: 'Não foi possível analisar os extratos',
                        details: {
                            errors: analysisResult.errors,
                            warnings: analysisResult.warnings,
                        },
                    },
                });
            }
            // Log de métricas de sucesso (sem dados sensíveis)
            const processingTime = Date.now() - startTime;
            console.log(`[${requestId}] SUCESSO - ` +
                `${uploadResult.files.length} arquivo(s), ` +
                `${analysisResult.result?.subscriptions.length ?? 0} assinatura(s), ` +
                `${analysisResult.result?.summary.transactionsAnalyzed ?? 0} transações, ` +
                `${processingTime}ms`);
            return reply.status(200).send({
                success: true,
                data: analysisResult.result,
            });
        }
        catch (error) {
            // SEGURANÇA: Log interno com detalhes, resposta externa sem detalhes
            const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
            const errorStack = error instanceof Error ? error.stack : undefined;
            console.error(`[${requestId}] ERRO INTERNO: ${errorMessage}`);
            if (process.env['NODE_ENV'] !== 'production' && errorStack) {
                console.error(`[${requestId}] Stack:`, errorStack);
            }
            return reply.status(500).send({
                success: false,
                error: {
                    code: 'INTERNAL_ERROR',
                    message: 'Erro interno ao processar a requisição',
                    // Em desenvolvimento, inclui hint para debug
                    ...(process.env['NODE_ENV'] !== 'production' && {
                        hint: errorMessage,
                        requestId,
                    }),
                },
            });
        }
    });
    /**
     * GET /api/health
     *
     * Endpoint de health check para monitoramento.
     */
    app.get('/api/health', async (_request, reply) => {
        return reply.status(200).send({
            success: true,
            data: {
                status: 'healthy',
                version: index_js_1.config.version,
                timestamp: new Date().toISOString(),
            },
        });
    });
    /**
     * GET /api/info
     *
     * Retorna informações sobre limites e formatos aceitos.
     */
    app.get('/api/info', async (_request, reply) => {
        return reply.status(200).send({
            success: true,
            data: {
                version: index_js_1.config.version,
                limits: {
                    maxFileSize: index_js_1.config.server.maxFileSize,
                    maxFiles: index_js_1.config.server.maxFiles,
                    allowedExtensions: index_js_1.config.upload.allowedExtensions,
                    allowedMimeTypes: index_js_1.config.upload.allowedMimeTypes,
                },
                supportedBanks: [
                    'Nubank',
                    'Itaú',
                    'Bradesco',
                    'Banco do Brasil',
                    'Caixa',
                    'Inter',
                    'Santander',
                    'Outros (CSV genérico)',
                ],
                uploadFieldName: 'files',
            },
        });
    });
}
/**
 * Processa arquivos do upload multipart
 *
 * SEGURANÇA:
 * - Valida cada arquivo individualmente
 * - Rejeita tipos não permitidos
 * - Limita quantidade de arquivos
 * - Processa em memória apenas
 *
 * @param request - Request do Fastify
 * @param requestId - ID da requisição para logs
 */
async function processUploadedFiles(request, requestId) {
    const files = [];
    const errors = [];
    const debugInfo = {
        partsReceived: 0,
        filesReceived: 0,
        fieldsReceived: 0,
    };
    try {
        // Itera sobre as partes do multipart
        const parts = request.parts();
        for await (const part of parts) {
            debugInfo.partsReceived++;
            // Log de debug para cada parte recebida
            console.log(`[${requestId}] Parte ${debugInfo.partsReceived}: ` +
                `type=${part.type}, fieldname=${part.fieldname}`);
            // Ignora campos que não são arquivos
            if (part.type !== 'file') {
                debugInfo.fieldsReceived++;
                continue;
            }
            debugInfo.filesReceived++;
            const file = part;
            // Log de debug do arquivo
            console.log(`[${requestId}] Arquivo recebido: ` +
                `fieldname=${file.fieldname}, filename=${file.filename}, mimetype=${file.mimetype}`);
            // SEGURANÇA: Valida quantidade de arquivos
            if (files.length >= index_js_1.config.server.maxFiles) {
                errors.push(`Máximo de ${index_js_1.config.server.maxFiles} arquivos permitido`);
                // Consome o stream para evitar memory leak
                await file.toBuffer();
                continue;
            }
            // SEGURANÇA: Valida tipo do arquivo
            const isValidType = isAllowedFileType(file.filename, file.mimetype);
            if (!isValidType) {
                errors.push(`Arquivo "${file.filename}" rejeitado: tipo "${file.mimetype}" não permitido. ` +
                    `Aceitos: ${index_js_1.config.upload.allowedExtensions.join(', ')}`);
                // Consome o stream para evitar memory leak
                await file.toBuffer();
                continue;
            }
            // Lê o conteúdo do arquivo para memória
            const buffer = await file.toBuffer();
            // SEGURANÇA: Valida tamanho
            if (buffer.length > index_js_1.config.server.maxFileSize) {
                errors.push(`Arquivo "${file.filename}" rejeitado: tamanho ${(buffer.length / (1024 * 1024)).toFixed(1)}MB ` +
                    `excede limite de ${index_js_1.config.server.maxFileSize / (1024 * 1024)}MB`);
                continue;
            }
            // SEGURANÇA: Valida que não está vazio
            if (buffer.length === 0) {
                errors.push(`Arquivo "${file.filename}" rejeitado: arquivo vazio`);
                continue;
            }
            files.push({
                filename: sanitizeFilename(file.filename),
                content: buffer,
                mimetype: file.mimetype,
            });
        }
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Erro ao processar upload';
        console.error(`[${requestId}] Erro no processamento de upload:`, errorMessage);
        errors.push(`Erro ao processar upload: ${errorMessage}`);
    }
    return { files, errors, debugInfo };
}
/**
 * Verifica se o tipo de arquivo é permitido
 */
function isAllowedFileType(filename, mimetype) {
    const ext = filename.toLowerCase().split('.').pop();
    const extWithDot = ext ? `.${ext}` : '';
    const validExtension = index_js_1.config.upload.allowedExtensions.includes(extWithDot);
    const validMime = index_js_1.config.upload.allowedMimeTypes.includes(mimetype);
    // Aceita se extensão OU mimetype for válido
    // (alguns browsers enviam mimetypes diferentes)
    return validExtension || validMime;
}
/**
 * Sanitiza nome do arquivo
 *
 * SEGURANÇA: Remove caracteres potencialmente perigosos
 * - Previne path traversal (../)
 * - Remove caracteres especiais
 * - Limita tamanho
 */
function sanitizeFilename(filename) {
    return filename
        .replace(/\.\./g, '') // Remove tentativas de path traversal
        .replace(/[^a-zA-Z0-9._-]/g, '_')
        .replace(/_{2,}/g, '_')
        .substring(0, 255);
}
/**
 * Limpa arquivos da memória de forma segura
 *
 * SEGURANÇA: Defense in depth
 * - Sobrescreve buffer com zeros antes de descartar
 * - Remove referências para permitir garbage collection
 */
function secureCleanupFiles(files) {
    for (const file of files) {
        if (file.content && file.content.length > 0) {
            // Sobrescreve o buffer com zeros
            file.content.fill(0);
        }
        // Remove referência
        file.content = null;
    }
}
//# sourceMappingURL=analysis-controller.js.map