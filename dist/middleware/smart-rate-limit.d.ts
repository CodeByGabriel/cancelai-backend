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
import type { FastifyRequest, FastifyReply, FastifyInstance } from 'fastify';
/**
 * Hook de rate limiting para Fastify
 *
 * IMPORTANTE:
 * - Em DESENVOLVIMENTO: Rate limiting é DESATIVADO (bypass completo)
 * - Em PRODUÇÃO: Rate limiting é ATIVO com proteção completa
 */
export declare function smartRateLimitHook(request: FastifyRequest, reply: FastifyReply): Promise<void>;
/**
 * Registra o hook de rate limit no Fastify
 *
 * O hook é registrado sempre, mas o bypass de desenvolvimento
 * é aplicado dentro do hook para manter a lógica centralizada
 */
export declare function registerSmartRateLimit(app: FastifyInstance): void;
/**
 * Retorna estatísticas do rate limiter (para debug/monitoramento)
 */
export declare function getRateLimitStats(): {
    activeClients: number;
    blockedClients: number;
    totalRequests: number;
    environment: 'production' | 'development';
    rateLimitActive: boolean;
};
/**
 * Limpa todos os registros (útil para testes)
 * ATENÇÃO: Usar apenas em desenvolvimento/testes
 */
export declare function clearRateLimitStore(): void;
//# sourceMappingURL=smart-rate-limit.d.ts.map