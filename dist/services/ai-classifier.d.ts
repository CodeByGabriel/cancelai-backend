/**
 * AI Classifier - Classificação Semântica para Cobranças Ambíguas
 *
 * Este serviço é uma camada FINAL e ADITIVA que:
 * - NÃO altera o detector heurístico existente
 * - NÃO recebe transações cruas (apenas resumos)
 * - SÓ processa cobranças recorrentes AMBÍGUAS
 * - Tem fallback silencioso se falhar
 *
 * ARQUITETURA:
 * 1. Recebe apenas subscriptions com confidence !== 'high'
 * 2. Envia resumos estruturados (não dados sensíveis)
 * 3. IA classifica: subscription | installment | not_subscription
 * 4. Se subscription com confidence >= 0.75: promove para resultado final
 */
import type { DetectedSubscription } from '../types/index.js';
/**
 * Resumo de uma cobrança ambígua para envio à IA
 * NÃO contém dados sensíveis nem transações cruas
 */
export interface AmbiguousChargeSummary {
    id: string;
    normalizedDescription: string;
    occurrenceCount: number;
    values: number[];
    monthsDetected: string[];
    flags: ChargeFlags;
    possibleServiceMatches: string[];
}
/**
 * Flags que indicam características da cobrança
 */
interface ChargeFlags {
    hasParc: boolean;
    hasGoogle: boolean;
    hasApple: boolean;
    hasInstallmentPattern: boolean;
    isKnownService: boolean;
    hasConsistentValue: boolean;
    hasMonthlyPattern: boolean;
}
/**
 * Resposta da IA para cada cobrança
 */
export interface AIClassification {
    id: string;
    classification: 'subscription' | 'installment' | 'not_subscription';
    confidence: number;
    reason: string;
}
/**
 * Resultado da classificação por IA
 */
export interface AIClassificationResult {
    processed: boolean;
    classifications: AIClassification[];
    error?: string;
}
/**
 * Verifica se a IA está configurada
 */
export declare function isAIConfigured(): boolean;
/**
 * Separa assinaturas confirmadas das ambíguas
 * Assinaturas confirmadas: confidence === 'high' OU score >= 0.80
 * Ambíguas: todas as outras
 */
export declare function separateSubscriptions(subscriptions: readonly DetectedSubscription[]): {
    confirmed: DetectedSubscription[];
    ambiguous: DetectedSubscription[];
};
/**
 * Classifica cobranças ambíguas usando IA
 *
 * @param ambiguousSubscriptions - Subscriptions com confidence !== 'high'
 * @returns Resultado da classificação
 */
export declare function classifyAmbiguousCharges(ambiguousSubscriptions: readonly DetectedSubscription[]): Promise<AIClassificationResult>;
/**
 * Aplica classificações da IA nas subscriptions ambíguas
 * Retorna apenas as que foram classificadas como subscription com alta confiança
 *
 * @param ambiguous - Subscriptions ambíguas originais
 * @param classifications - Classificações da IA
 * @returns Subscriptions promovidas (agora confirmadas)
 */
export declare function applyAIClassifications(ambiguous: readonly DetectedSubscription[], classifications: AIClassification[]): {
    promoted: DetectedSubscription[];
    discarded: DetectedSubscription[];
    unchanged: DetectedSubscription[];
};
/**
 * Pipeline completo de classificação com IA
 *
 * 1. Separa confirmed/ambiguous
 * 2. Envia ambiguous para IA
 * 3. Aplica classificações
 * 4. Retorna resultado final (confirmed + promoted + unchanged)
 */
export declare function classifyWithAI(subscriptions: readonly DetectedSubscription[]): Promise<DetectedSubscription[]>;
export {};
//# sourceMappingURL=ai-classifier.d.ts.map