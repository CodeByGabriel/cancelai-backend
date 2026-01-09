/**
 * Utilitários de manipulação de strings para o Cancelaí
 *
 * Funções especializadas para normalização de descrições bancárias brasileiras.
 */
/**
 * Normaliza uma descrição de transação para comparação
 *
 * Remove caracteres especiais, normaliza espaços, converte para minúsculas.
 * Mantém apenas informações relevantes para identificação do serviço.
 */
export declare function normalizeDescription(description: string): string;
/**
 * Extrai o nome provável do serviço de uma descrição
 *
 * Tenta identificar o nome comercial removendo ruídos comuns.
 */
export declare function extractServiceName(description: string): string;
/**
 * Calcula similaridade entre duas descrições
 *
 * Usa o algoritmo Dice's Coefficient que é eficiente para strings curtas.
 */
export declare function calculateSimilarity(str1: string, str2: string): number;
/**
 * Agrupa strings similares
 *
 * Útil para agrupar variações de um mesmo serviço.
 */
export declare function groupSimilarStrings(strings: string[], threshold: number): string[][];
/**
 * Remove acentos de uma string
 */
export declare function removeAccents(str: string): string;
/**
 * Gera um hash simples para deduplicação de transações
 *
 * SEGURANÇA: Não é criptográfico, apenas para deduplicação em memória.
 */
export declare function generateTransactionHash(date: Date, amount: number, description: string): string;
/**
 * Capitaliza o nome de um serviço para exibição
 */
export declare function capitalizeServiceName(name: string): string;
//# sourceMappingURL=string.d.ts.map