"use strict";
/**
 * Rate Limit Inteligente
 *
 * Implementa rate limiting baseado em múltiplos fatores:
 * 1. IP do cliente
 * 2. Hash do User-Agent (para identificar automações)
 * 3. Tamanho acumulado de upload por janela de tempo
 *
 * COMPORTAMENTO POR AMBIENTE:
 * - DESENVOLVIMENTO (NODE_ENV !== 'production'):
 *   Rate limiting DESATIVADO para não bloquear testes
 * - PRODUÇÃO (NODE_ENV === 'production'):
 *   Rate limiting ATIVO com proteção completa
 *
 * DECISÕES DE DESIGN:
 * - Window sliding de 1 minuto
 * - Limites progressivos (warning → block)
 * - IPs suspeitos (muitos requests) são bloqueados mais rápido
 * - Upload size é contabilizado para prevenir abuse por grandes arquivos
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.smartRateLimitHook = smartRateLimitHook;
exports.registerSmartRateLimit = registerSmartRateLimit;
exports.getRateLimitStats = getRateLimitStats;
exports.clearRateLimitStore = clearRateLimitStore;
const crypto_1 = require("crypto");
/**
 * Verifica se estamos em ambiente de produção
 * IMPORTANTE: Apenas em produção o rate limiting é aplicado
 */
function isProduction() {
    return process.env['NODE_ENV'] === 'production';
}
/**
 * Store em memória para rate limiting
 * Em produção, considerar usar Redis para compartilhar entre instâncias
 */
const usageStore = new Map();
/**
 * Limites por ambiente
 *
 * PRODUÇÃO: Limites restritivos para proteger o serviço
 * DESENVOLVIMENTO: Limites relaxados para não atrapalhar testes
 */
const LIMITS_PRODUCTION = {
    // Requisições por janela de tempo (1 minuto)
    maxRequestsPerWindow: parseInt(process.env['RATE_LIMIT_MAX'] ?? '15', 10),
    // Tamanho máximo de upload acumulado por janela (50MB)
    maxUploadBytesPerWindow: 50 * 1024 * 1024,
    // Janela de tempo em ms (1 minuto)
    windowMs: 60 * 1000,
    // Tempo de bloqueio em ms (5 minutos)
    blockDurationMs: 5 * 60 * 1000,
    // Limiar para considerar "suspeito" (requests por segundo)
    suspiciousThreshold: 10,
};
const LIMITS_DEVELOPMENT = {
    // Em desenvolvimento: limites muito altos
    maxRequestsPerWindow: 1000,
    maxUploadBytesPerWindow: 500 * 1024 * 1024, // 500MB
    windowMs: 60 * 1000,
    blockDurationMs: 10 * 1000, // Apenas 10 segundos
    suspiciousThreshold: 1000, // Praticamente impossível atingir
};
/**
 * Retorna os limites apropriados para o ambiente atual
 */
function getLimits() {
    return isProduction() ? LIMITS_PRODUCTION : LIMITS_DEVELOPMENT;
}
/**
 * Gera uma chave única para o cliente
 * Combina IP + hash do User-Agent para identificação mais precisa
 */
function getClientKey(request) {
    const ip = getClientIP(request);
    const userAgent = request.headers['user-agent'] ?? 'unknown';
    // Hash do User-Agent para privacidade
    const uaHash = (0, crypto_1.createHash)('md5')
        .update(userAgent)
        .digest('hex')
        .substring(0, 8);
    return `${ip}:${uaHash}`;
}
/**
 * Extrai o IP real do cliente (considerando proxies)
 */
function getClientIP(request) {
    // Ordem de prioridade para headers de proxy
    const forwardedFor = request.headers['x-forwarded-for'];
    if (forwardedFor) {
        const ips = Array.isArray(forwardedFor)
            ? forwardedFor[0]
            : forwardedFor.split(',')[0];
        return ips?.trim() ?? 'unknown';
    }
    const realIP = request.headers['x-real-ip'];
    if (realIP) {
        return Array.isArray(realIP) ? realIP[0] : realIP;
    }
    return request.ip ?? 'unknown';
}
/**
 * Limpa registros expirados do store
 */
function cleanupExpiredRecords() {
    const limits = getLimits();
    const now = Date.now();
    const expiredKeys = [];
    for (const [key, usage] of usageStore.entries()) {
        // Remove registros que expiraram a janela + tempo de bloqueio
        if (now - usage.lastRequestAt > limits.windowMs + limits.blockDurationMs) {
            expiredKeys.push(key);
        }
    }
    for (const key of expiredKeys) {
        usageStore.delete(key);
    }
}
// Limpa registros expirados a cada minuto
setInterval(cleanupExpiredRecords, 60 * 1000);
/**
 * Verifica se o cliente está dentro dos limites
 *
 * IMPORTANTE: Em desenvolvimento, esta função é muito permissiva
 */
function checkRateLimit(clientKey, uploadSize = 0) {
    const limits = getLimits();
    const now = Date.now();
    // Busca ou cria registro do cliente
    let usage = usageStore.get(clientKey);
    if (!usage) {
        usage = {
            requestCount: 0,
            totalUploadBytes: 0,
            firstRequestAt: now,
            lastRequestAt: now,
            blocked: false,
        };
        usageStore.set(clientKey, usage);
    }
    // Verifica se está bloqueado
    if (usage.blocked) {
        const blockEndTime = usage.lastRequestAt + limits.blockDurationMs;
        if (now < blockEndTime) {
            return {
                allowed: false,
                reason: usage.blockReason ?? 'Muitas requisições. Aguarde.',
                retryAfter: Math.ceil((blockEndTime - now) / 1000),
            };
        }
        // Tempo de bloqueio passou, reseta
        usage.blocked = false;
        usage.blockReason = undefined;
    }
    // Verifica se a janela expirou e reseta contadores
    if (now - usage.firstRequestAt > limits.windowMs) {
        usage.requestCount = 0;
        usage.totalUploadBytes = 0;
        usage.firstRequestAt = now;
    }
    // Incrementa contadores
    usage.requestCount++;
    usage.totalUploadBytes += uploadSize;
    usage.lastRequestAt = now;
    // Verifica limite de requisições
    if (usage.requestCount > limits.maxRequestsPerWindow) {
        usage.blocked = true;
        usage.blockReason = 'Limite de requisições excedido. Tente novamente em alguns minutos.';
        return {
            allowed: false,
            reason: usage.blockReason,
            retryAfter: Math.ceil(limits.blockDurationMs / 1000),
        };
    }
    // Verifica limite de upload
    if (usage.totalUploadBytes > limits.maxUploadBytesPerWindow) {
        usage.blocked = true;
        usage.blockReason = 'Limite de upload excedido. Tente novamente em alguns minutos.';
        return {
            allowed: false,
            reason: usage.blockReason,
            retryAfter: Math.ceil(limits.blockDurationMs / 1000),
        };
    }
    // Verifica comportamento suspeito (muitas requests muito rápido)
    // NOTA: Em desenvolvimento, o threshold é muito alto (1000 req/s)
    const elapsedSeconds = Math.max((now - usage.firstRequestAt) / 1000, 0.1); // Mínimo 0.1s para evitar divisão por zero
    const requestsPerSecond = usage.requestCount / elapsedSeconds;
    if (requestsPerSecond > limits.suspiciousThreshold) {
        usage.blocked = true;
        usage.blockReason = 'Taxa de requisições muito alta. Aguarde antes de tentar novamente.';
        return {
            allowed: false,
            reason: usage.blockReason,
            retryAfter: Math.ceil(limits.blockDurationMs / 1000),
        };
    }
    return { allowed: true };
}
/**
 * Hook de rate limiting para Fastify
 *
 * IMPORTANTE:
 * - Em DESENVOLVIMENTO: Rate limiting é DESATIVADO (bypass completo)
 * - Em PRODUÇÃO: Rate limiting é ATIVO com proteção completa
 */
async function smartRateLimitHook(request, reply) {
    // ==========================================================
    // BYPASS PARA DESENVOLVIMENTO
    // Em ambiente de desenvolvimento, NÃO aplicar rate limiting
    // para permitir testes livres sem bloqueios
    // ==========================================================
    if (!isProduction()) {
        // Em desenvolvimento: permitir todas as requisições
        return;
    }
    // ==========================================================
    // PRODUÇÃO: Aplicar rate limiting completo
    // ==========================================================
    const clientKey = getClientKey(request);
    // Estima tamanho do upload pelo Content-Length
    const contentLength = parseInt(request.headers['content-length'] ?? '0', 10);
    const result = checkRateLimit(clientKey, contentLength);
    if (!result.allowed) {
        // Log para monitoramento (sem dados sensíveis)
        // Mostra apenas o IP (sem hash do user-agent)
        console.warn(`[RateLimit] Cliente bloqueado: ${clientKey.split(':')[0]} - ${result.reason}`);
        // Resposta com status HTTP 429 (Too Many Requests)
        reply
            .code(429)
            .header('Retry-After', result.retryAfter?.toString() ?? '60')
            .header('X-RateLimit-Limit', LIMITS_PRODUCTION.maxRequestsPerWindow.toString())
            .header('X-RateLimit-Reset', result.retryAfter?.toString() ?? '60')
            .send({
            success: false,
            error: {
                code: 'RATE_LIMIT_EXCEEDED',
                message: result.reason ?? 'Muitas requisições. Tente novamente mais tarde.',
                details: {
                    retryAfter: result.retryAfter,
                },
            },
        });
        // Importante: lançar erro para interromper o fluxo
        throw new Error('Rate limit exceeded');
    }
}
/**
 * Registra o hook de rate limit no Fastify
 *
 * O hook é registrado sempre, mas o bypass de desenvolvimento
 * é aplicado dentro do hook para manter a lógica centralizada
 */
function registerSmartRateLimit(app) {
    // Aplica o hook apenas para rotas de análise
    app.addHook('preHandler', async (request, reply) => {
        // Só aplica rate limit para POST /api/analyze
        if (request.method === 'POST' && request.url.startsWith('/api/analyze')) {
            try {
                await smartRateLimitHook(request, reply);
            }
            catch {
                // Erro já foi tratado e resposta enviada
                return;
            }
        }
    });
    // Log informativo sobre o estado do rate limiting
    if (isProduction()) {
        console.log('[RateLimit] Rate limiting ATIVO (produção)');
        console.log(`[RateLimit] Limites: ${LIMITS_PRODUCTION.maxRequestsPerWindow} req/min, ${LIMITS_PRODUCTION.maxUploadBytesPerWindow / (1024 * 1024)}MB/min`);
    }
    else {
        console.log('[RateLimit] Rate limiting DESATIVADO (desenvolvimento)');
        console.log('[RateLimit] Para ativar, defina NODE_ENV=production');
    }
}
/**
 * Retorna estatísticas do rate limiter (para debug/monitoramento)
 */
function getRateLimitStats() {
    let blockedClients = 0;
    let totalRequests = 0;
    for (const usage of usageStore.values()) {
        if (usage.blocked)
            blockedClients++;
        totalRequests += usage.requestCount;
    }
    return {
        activeClients: usageStore.size,
        blockedClients,
        totalRequests,
        environment: isProduction() ? 'production' : 'development',
        rateLimitActive: isProduction(),
    };
}
/**
 * Limpa todos os registros (útil para testes)
 * ATENÇÃO: Usar apenas em desenvolvimento/testes
 */
function clearRateLimitStore() {
    if (!isProduction()) {
        usageStore.clear();
        console.log('[RateLimit] Store limpo (desenvolvimento)');
    }
}
//# sourceMappingURL=smart-rate-limit.js.map