/**
 * Utilitários de manipulação de datas para o Cancelaí
 *
 * Funções especializadas para parsing de datas em formatos brasileiros.
 */
/**
 * Faz parsing de uma string de data em formatos brasileiros
 *
 * @returns Date válida ou null se não conseguir parsear
 */
export declare function parseDate(dateStr: string): Date | null;
/**
 * Verifica se uma data é válida
 */
export declare function isValidDate(date: Date): boolean;
/**
 * Calcula a diferença em dias entre duas datas
 */
export declare function daysBetween(date1: Date, date2: Date): number;
/**
 * Verifica se duas datas estão aproximadamente no mesmo dia do mês
 *
 * @param tolerance - Dias de tolerância
 */
export declare function isSameDayOfMonth(date1: Date, date2: Date, tolerance: number): boolean;
/**
 * Retorna o número de dias em um mês
 */
export declare function daysInMonth(date: Date): number;
/**
 * Verifica se o intervalo entre datas é aproximadamente mensal
 *
 * @param dates - Array de datas ordenadas
 * @param toleranceDays - Tolerância em dias (padrão: 5)
 */
export declare function isMonthlyPattern(dates: Date[], toleranceDays?: number): boolean;
/**
 * Encontra a data mais antiga e mais recente de um array
 */
export declare function getDateRange(dates: Date[]): {
    start: Date;
    end: Date;
} | null;
/**
 * Formata uma data para exibição no formato brasileiro
 */
export declare function formatDateBR(date: Date): string;
//# sourceMappingURL=date.d.ts.map