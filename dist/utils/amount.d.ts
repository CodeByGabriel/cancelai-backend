/**
 * Utilitários de manipulação de valores monetários para o Cancelaí
 *
 * Funções especializadas para parsing de valores em formato brasileiro.
 */
/**
 * Faz parsing de um valor monetário em formato brasileiro
 *
 * Suporta formatos:
 * - 1.234,56 (brasileiro)
 * - 1234.56 (americano)
 * - R$ 1.234,56
 * - -1.234,56 (negativo)
 * - (1.234,56) (negativo entre parênteses)
 *
 * @returns Valor absoluto como número positivo, ou null se inválido
 */
export declare function parseAmount(amountStr: string): number | null;
/**
 * Determina se um valor representa um débito baseado no contexto
 *
 * @param rawAmount - String original do valor
 * @param typeColumn - Valor da coluna de tipo, se existir
 */
export declare function isDebit(rawAmount: string, typeColumn?: string): boolean;
/**
 * Verifica se dois valores estão dentro de uma tolerância percentual
 *
 * @param value1 - Primeiro valor
 * @param value2 - Segundo valor
 * @param tolerancePercent - Tolerância em porcentagem (0.15 = 15%)
 */
export declare function isWithinTolerance(value1: number, value2: number, tolerancePercent: number): boolean;
/**
 * Calcula a média de um array de valores
 */
export declare function calculateAverage(values: number[]): number;
/**
 * Formata um valor para exibição em Real brasileiro
 */
export declare function formatCurrency(value: number): string;
/**
 * Arredonda um valor para 2 casas decimais
 */
export declare function roundToTwo(value: number): number;
//# sourceMappingURL=amount.d.ts.map