/**
 * DeepSeek Analyzer - Camada auxiliar de IA para refinamento de resultados
 *
 * IMPORTANTE: Este serviço é OPCIONAL e AUXILIAR. Ele NUNCA:
 * - Cria novas assinaturas
 * - Remove assinaturas detectadas
 * - Substitui o detector principal
 *
 * Ele APENAS pode:
 * - Ajustar confidence em ±0.1 (máximo)
 * - Sugerir nome canônico mais legível
 * - Sugerir categoria mais apropriada
 *
 * Se a API falhar ou não estiver configurada, o sistema continua normalmente.
 */
import type { DetectedSubscription } from '../types/index.js';
/**
 * Verifica se o serviço está configurado
 */
export declare function isDeepSeekConfigured(): boolean;
/**
 * Refina as assinaturas detectadas usando DeepSeek
 *
 * Esta função é segura para chamar mesmo sem API key configurada.
 * Se falhar por qualquer motivo, retorna as assinaturas originais.
 *
 * @param subscriptions - Assinaturas detectadas pelo detector principal
 * @returns Assinaturas refinadas (ou originais se falhar)
 */
export declare function refineWithDeepSeek(subscriptions: readonly DetectedSubscription[]): Promise<DetectedSubscription[]>;
//# sourceMappingURL=deepseek-analyzer.d.ts.map