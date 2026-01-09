/**
 * Tipos centrais do Cancelaí
 *
 * DECISÃO DE DESIGN: Todos os tipos são imutáveis (readonly) para prevenir
 * mutações acidentais durante o processamento de dados sensíveis.
 */
/**
 * Representa uma transação bancária normalizada
 */
export interface Transaction {
    readonly date: Date;
    readonly description: string;
    readonly originalDescription: string;
    readonly amount: number;
    readonly type: 'debit' | 'credit';
    readonly source: string;
}
/**
 * Transação com metadados adicionais após processamento
 */
export interface ProcessedTransaction extends Transaction {
    readonly normalizedDescription: string;
    readonly hash: string;
}
/**
 * Representa uma assinatura detectada
 */
export interface DetectedSubscription {
    readonly id: string;
    readonly name: string;
    readonly originalNames: readonly string[];
    readonly monthlyAmount: number;
    readonly annualAmount: number;
    readonly occurrences: number;
    readonly transactions: readonly SubscriptionTransaction[];
    readonly confidence: 'high' | 'medium' | 'low';
    readonly confidenceScore?: number;
    readonly confidenceReasons: readonly string[];
    readonly category?: SubscriptionCategory;
    readonly cancelInstructions?: string;
}
/**
 * Transação associada a uma assinatura
 */
export interface SubscriptionTransaction {
    readonly date: Date;
    readonly amount: number;
    readonly description: string;
}
/**
 * Categorias de assinaturas conhecidas
 */
export type SubscriptionCategory = 'streaming' | 'music' | 'gaming' | 'software' | 'cloud' | 'news' | 'fitness' | 'food' | 'transport' | 'education' | 'finance' | 'other';
/**
 * Resultado do processamento de extratos
 */
export interface AnalysisResult {
    readonly subscriptions: readonly DetectedSubscription[];
    readonly summary: AnalysisSummary;
    readonly metadata: AnalysisMetadata;
    readonly warnings?: readonly string[];
    readonly info?: readonly string[];
}
/**
 * Resumo da análise
 */
export interface AnalysisSummary {
    readonly totalMonthlySpending: number;
    readonly totalAnnualSpending: number;
    readonly subscriptionCount: number;
    readonly highConfidenceCount: number;
    readonly mediumConfidenceCount: number;
    readonly lowConfidenceCount: number;
    readonly periodStart: Date;
    readonly periodEnd: Date;
    readonly transactionsAnalyzed: number;
}
/**
 * Metadados da análise (para debugging, sem dados sensíveis)
 */
export interface AnalysisMetadata {
    readonly processedAt: Date;
    readonly processingTimeMs: number;
    readonly filesProcessed: number;
    readonly bankFormatsDetected: readonly string[];
    readonly version: string;
}
/**
 * Configuração de um parser de banco
 */
export interface BankParserConfig {
    readonly name: string;
    readonly patterns: readonly RegExp[];
    readonly dateFormats: readonly string[];
    readonly columnMappings?: CSVColumnMapping;
}
/**
 * Mapeamento de colunas para CSV
 */
export interface CSVColumnMapping {
    readonly date: string | readonly string[];
    readonly description: string | readonly string[];
    readonly amount: string | readonly string[];
    readonly type?: string | readonly string[];
}
/**
 * Resultado do parsing de um arquivo
 */
export interface ParseResult {
    readonly success: boolean;
    readonly transactions: readonly Transaction[];
    readonly bankDetected: string;
    readonly errors: readonly string[];
    readonly warnings: readonly string[];
}
/**
 * Erro estruturado da API
 */
export interface ApiError {
    readonly code: string;
    readonly message: string;
    readonly details?: Record<string, unknown>;
}
/**
 * Resposta padrão da API
 */
export interface ApiResponse<T> {
    readonly success: boolean;
    readonly data?: T;
    readonly error?: ApiError;
}
//# sourceMappingURL=index.d.ts.map