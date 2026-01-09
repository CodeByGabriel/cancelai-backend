"use strict";
/**
 * Utilitários de manipulação de valores monetários para o Cancelaí
 *
 * Funções especializadas para parsing de valores em formato brasileiro.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseAmount = parseAmount;
exports.isDebit = isDebit;
exports.isWithinTolerance = isWithinTolerance;
exports.calculateAverage = calculateAverage;
exports.formatCurrency = formatCurrency;
exports.roundToTwo = roundToTwo;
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
function parseAmount(amountStr) {
    if (!amountStr || typeof amountStr !== 'string')
        return null;
    let cleaned = amountStr.trim();
    // Verifica se é negativo (entre parênteses ou com sinal)
    const isNegative = cleaned.includes('-') || (cleaned.startsWith('(') && cleaned.endsWith(')'));
    // Remove símbolos de moeda e parênteses
    cleaned = cleaned
        .replace(/R\$\s*/gi, '')
        .replace(/[()]/g, '')
        .replace(/-/g, '')
        .trim();
    // Se tem ponto e vírgula, assume formato brasileiro (1.234,56)
    if (cleaned.includes(',') && cleaned.includes('.')) {
        // Formato brasileiro: ponto é milhar, vírgula é decimal
        cleaned = cleaned.replace(/\./g, '').replace(',', '.');
    }
    else if (cleaned.includes(',')) {
        // Só vírgula: assume decimal brasileiro
        cleaned = cleaned.replace(',', '.');
    }
    // Remove pontos extras que sobraram (milhares)
    const lastDotIndex = cleaned.lastIndexOf('.');
    if (lastDotIndex !== -1) {
        const beforeDot = cleaned.substring(0, lastDotIndex).replace(/\./g, '');
        const afterDot = cleaned.substring(lastDotIndex);
        cleaned = beforeDot + afterDot;
    }
    const value = parseFloat(cleaned);
    if (isNaN(value))
        return null;
    // Retorna sempre positivo - o tipo (débito/crédito) é determinado separadamente
    return Math.abs(value);
}
/**
 * Determina se um valor representa um débito baseado no contexto
 *
 * @param rawAmount - String original do valor
 * @param typeColumn - Valor da coluna de tipo, se existir
 */
function isDebit(rawAmount, typeColumn) {
    // Se tem coluna de tipo explícita
    if (typeColumn) {
        const typeLower = typeColumn.toLowerCase();
        return (typeLower.includes('deb') ||
            typeLower.includes('saida') ||
            typeLower.includes('saída') ||
            typeLower.includes('d'));
    }
    // Verifica sinais no valor
    const trimmed = rawAmount.trim();
    return trimmed.startsWith('-') || (trimmed.startsWith('(') && trimmed.endsWith(')'));
}
/**
 * Verifica se dois valores estão dentro de uma tolerância percentual
 *
 * @param value1 - Primeiro valor
 * @param value2 - Segundo valor
 * @param tolerancePercent - Tolerância em porcentagem (0.15 = 15%)
 */
function isWithinTolerance(value1, value2, tolerancePercent) {
    if (value1 === 0 && value2 === 0)
        return true;
    if (value1 === 0 || value2 === 0)
        return false;
    const diff = Math.abs(value1 - value2);
    const avg = (value1 + value2) / 2;
    const percentDiff = diff / avg;
    return percentDiff <= tolerancePercent;
}
/**
 * Calcula a média de um array de valores
 */
function calculateAverage(values) {
    if (values.length === 0)
        return 0;
    const sum = values.reduce((acc, val) => acc + val, 0);
    return sum / values.length;
}
/**
 * Formata um valor para exibição em Real brasileiro
 */
function formatCurrency(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
}
/**
 * Arredonda um valor para 2 casas decimais
 */
function roundToTwo(value) {
    return Math.round(value * 100) / 100;
}
//# sourceMappingURL=amount.js.map