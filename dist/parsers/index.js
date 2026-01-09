"use strict";
/**
 * Gerenciador de Parsers
 *
 * Coordena múltiplos parsers e escolhe o mais apropriado para cada arquivo.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PDFParser = exports.CSVParser = void 0;
exports.parseStatements = parseStatements;
const csv_parser_js_1 = require("./csv-parser.js");
const pdf_parser_js_1 = require("./pdf-parser.js");
/**
 * Registro de todos os parsers disponíveis
 */
const parsers = [new csv_parser_js_1.CSVParser(), new pdf_parser_js_1.PDFParser()];
/**
 * Processa múltiplos arquivos de extrato
 *
 * SEGURANÇA: Cada arquivo é processado independentemente e descartado após uso.
 */
async function parseStatements(files) {
    const allTransactions = [];
    const results = [];
    for (const file of files) {
        const result = await parseFile(file);
        results.push(result);
        if (result.success) {
            allTransactions.push(...result.transactions);
        }
    }
    // Deduplica transações entre arquivos (caso o usuário envie extratos sobrepostos)
    const deduplicatedTransactions = deduplicateTransactions(allTransactions);
    return {
        transactions: deduplicatedTransactions,
        results,
    };
}
/**
 * Processa um único arquivo
 */
async function parseFile(file) {
    // Encontra um parser compatível
    const parser = findParser(file);
    if (!parser) {
        return {
            success: false,
            transactions: [],
            bankDetected: 'Desconhecido',
            errors: [
                `Formato de arquivo não suportado: ${file.mimetype}`,
                'Formatos aceitos: PDF, CSV',
            ],
            warnings: [],
        };
    }
    try {
        const result = await parser.parse(file.content, file.filename);
        // SEGURANÇA: Limpa referência ao conteúdo do arquivo após processamento
        // O garbage collector vai limpar, mas isso ajuda a liberar mais rápido
        file.content = null;
        return result;
    }
    catch (error) {
        return {
            success: false,
            transactions: [],
            bankDetected: 'Desconhecido',
            errors: [
                `Erro ao processar ${file.filename}: ${error instanceof Error ? error.message : 'Erro desconhecido'}`,
            ],
            warnings: [],
        };
    }
}
/**
 * Encontra o parser mais apropriado para um arquivo
 */
function findParser(file) {
    // Primeiro, tenta pela extensão do arquivo
    for (const parser of parsers) {
        if (parser.canParse(file.content, file.filename)) {
            return parser;
        }
    }
    // Fallback: tenta pelo MIME type
    if (file.mimetype === 'application/pdf') {
        return parsers.find((p) => p.name === 'PDF Parser') ?? null;
    }
    if (file.mimetype === 'text/csv' ||
        file.mimetype === 'text/plain' ||
        file.mimetype === 'application/vnd.ms-excel') {
        return parsers.find((p) => p.name === 'CSV Parser') ?? null;
    }
    return null;
}
/**
 * Remove transações duplicadas
 *
 * Considera duplicada se: mesma data, mesmo valor, descrição similar
 */
function deduplicateTransactions(transactions) {
    const seen = new Map();
    for (const transaction of transactions) {
        const key = generateDeduplicationKey(transaction);
        // Se já existe, mantém apenas se a descrição for mais completa
        const existing = seen.get(key);
        if (existing) {
            if (transaction.description.length > existing.description.length) {
                seen.set(key, transaction);
            }
        }
        else {
            seen.set(key, transaction);
        }
    }
    return Array.from(seen.values());
}
/**
 * Gera uma chave única para deduplicação
 */
function generateDeduplicationKey(transaction) {
    const dateStr = transaction.date.toISOString().split('T')[0];
    const amountStr = transaction.amount.toFixed(2);
    // Usa apenas os primeiros 20 caracteres da descrição normalizada
    const descNorm = transaction.description
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .substring(0, 20);
    return `${dateStr}|${amountStr}|${descNorm}`;
}
var csv_parser_js_2 = require("./csv-parser.js");
Object.defineProperty(exports, "CSVParser", { enumerable: true, get: function () { return csv_parser_js_2.CSVParser; } });
var pdf_parser_js_2 = require("./pdf-parser.js");
Object.defineProperty(exports, "PDFParser", { enumerable: true, get: function () { return pdf_parser_js_2.PDFParser; } });
//# sourceMappingURL=index.js.map