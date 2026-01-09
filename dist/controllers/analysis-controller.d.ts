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
import type { FastifyInstance } from 'fastify';
/**
 * Registra as rotas de análise
 */
export declare function registerAnalysisRoutes(app: FastifyInstance): Promise<void>;
//# sourceMappingURL=analysis-controller.d.ts.map