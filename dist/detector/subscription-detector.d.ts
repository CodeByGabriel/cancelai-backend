/**
 * Detector de Assinaturas Recorrentes - v2.0
 *
 * Este é o módulo mais crítico do Cancelaí. Ele analisa transações
 * e identifica padrões de cobrança recorrente (assinaturas).
 *
 * ALGORITMO DE SCORE PONDERADO:
 * ═══════════════════════════════════════════════════════════════
 *
 * O score final é calculado com a fórmula:
 *
 * confidenceScore =
 *   stringSimilarityScore * 0.25 +      // Similaridade de descrição
 *   recurrenceScore * 0.35 +            // Regularidade temporal
 *   valueStabilityScore * 0.20 +        // Estabilidade de valor
 *   knownServiceBonus * 0.20            // Match com serviço conhecido
 *
 * CLASSIFICAÇÃO:
 * - score >= 0.80 → Alta confiança (quase certeza de assinatura)
 * - 0.60 <= score < 0.80 → Média confiança (provável assinatura)
 * - score < 0.60 → Baixa confiança (verificar manualmente)
 *
 * DECISÕES DE DESIGN:
 * 1. Pesos calibrados com base em análise de extratos reais
 * 2. Recorrência temporal tem maior peso (padrão mensal é forte indicador)
 * 3. Serviços conhecidos aumentam confiança significativamente
 * 4. Tolerância de ±5 dias para variações de data de cobrança
 * 5. Tolerância de ±15% para variações de valor
 */
import type { Transaction, AnalysisResult } from '../types/index.js';
/**
 * Detecta assinaturas recorrentes a partir de transações
 */
export declare function detectSubscriptions(transactions: Transaction[]): Promise<AnalysisResult>;
//# sourceMappingURL=subscription-detector.d.ts.map