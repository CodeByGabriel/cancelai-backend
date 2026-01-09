"use strict";
/**
 * Utilitários de manipulação de strings para o Cancelaí
 *
 * Funções especializadas para normalização de descrições bancárias brasileiras.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeDescription = normalizeDescription;
exports.extractServiceName = extractServiceName;
exports.calculateSimilarity = calculateSimilarity;
exports.groupSimilarStrings = groupSimilarStrings;
exports.removeAccents = removeAccents;
exports.generateTransactionHash = generateTransactionHash;
exports.capitalizeServiceName = capitalizeServiceName;
const string_similarity_1 = __importDefault(require("string-similarity"));
/**
 * Normaliza uma descrição de transação para comparação
 *
 * Remove caracteres especiais, normaliza espaços, converte para minúsculas.
 * Mantém apenas informações relevantes para identificação do serviço.
 */
function normalizeDescription(description) {
    return (description
        .toLowerCase()
        // Remove códigos de autorização comuns em extratos brasileiros
        .replace(/\b\d{6,}\b/g, '')
        // Remove datas no formato DD/MM ou DD/MM/YY
        .replace(/\d{2}\/\d{2}(\/\d{2,4})?/g, '')
        // Remove horários
        .replace(/\d{2}:\d{2}(:\d{2})?/g, '')
        // Remove caracteres especiais mas mantém espaços
        .replace(/[^\w\s]/g, ' ')
        // Normaliza múltiplos espaços
        .replace(/\s+/g, ' ')
        // Remove prefixos comuns de bancos
        .replace(/^(pag\*|pagamento|compra|deb|cred|pix|ted|doc|transf|transferencia)\s*/i, '')
        .trim());
}
/**
 * Extrai o nome provável do serviço de uma descrição
 *
 * Tenta identificar o nome comercial removendo ruídos comuns.
 */
function extractServiceName(description) {
    const normalized = normalizeDescription(description);
    // Pega as primeiras palavras significativas (geralmente o nome do serviço)
    const words = normalized.split(' ').filter((w) => w.length > 2);
    const significantWords = words.slice(0, 3);
    return significantWords.join(' ') || normalized;
}
/**
 * Calcula similaridade entre duas descrições
 *
 * Usa o algoritmo Dice's Coefficient que é eficiente para strings curtas.
 */
function calculateSimilarity(str1, str2) {
    const normalized1 = normalizeDescription(str1);
    const normalized2 = normalizeDescription(str2);
    // Strings idênticas após normalização
    if (normalized1 === normalized2) {
        return 1.0;
    }
    // Uma das strings está vazia
    if (!normalized1 || !normalized2) {
        return 0;
    }
    return string_similarity_1.default.compareTwoStrings(normalized1, normalized2);
}
/**
 * Agrupa strings similares
 *
 * Útil para agrupar variações de um mesmo serviço.
 */
function groupSimilarStrings(strings, threshold) {
    const groups = [];
    const used = new Set();
    for (let i = 0; i < strings.length; i++) {
        if (used.has(i))
            continue;
        const group = [strings[i]];
        used.add(i);
        for (let j = i + 1; j < strings.length; j++) {
            if (used.has(j))
                continue;
            const similarity = calculateSimilarity(strings[i], strings[j]);
            if (similarity >= threshold) {
                group.push(strings[j]);
                used.add(j);
            }
        }
        groups.push(group);
    }
    return groups;
}
/**
 * Remove acentos de uma string
 */
function removeAccents(str) {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
/**
 * Gera um hash simples para deduplicação de transações
 *
 * SEGURANÇA: Não é criptográfico, apenas para deduplicação em memória.
 */
function generateTransactionHash(date, amount, description) {
    const dateStr = date.toISOString().split('T')[0];
    const amountStr = amount.toFixed(2);
    const descNorm = normalizeDescription(description).substring(0, 50);
    // Hash simples baseado em string
    let hash = 0;
    const combined = `${dateStr}|${amountStr}|${descNorm}`;
    for (let i = 0; i < combined.length; i++) {
        const char = combined.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash; // Converte para 32bit integer
    }
    return Math.abs(hash).toString(36);
}
/**
 * Capitaliza o nome de um serviço para exibição
 */
function capitalizeServiceName(name) {
    // Serviços com capitalização específica
    const specialCases = {
        netflix: 'Netflix',
        spotify: 'Spotify',
        'amazon prime': 'Amazon Prime',
        'disney+': 'Disney+',
        'disney plus': 'Disney+',
        'hbo max': 'HBO Max',
        max: 'Max',
        globoplay: 'Globoplay',
        youtube: 'YouTube',
        'youtube music': 'YouTube Music',
        'youtube premium': 'YouTube Premium',
        xbox: 'Xbox',
        playstation: 'PlayStation',
        steam: 'Steam',
        adobe: 'Adobe',
        'microsoft 365': 'Microsoft 365',
        dropbox: 'Dropbox',
        'google one': 'Google One',
        icloud: 'iCloud',
        ifood: 'iFood',
        uber: 'Uber',
        rappi: 'Rappi',
        duolingo: 'Duolingo',
        linkedin: 'LinkedIn',
        canva: 'Canva',
        deezer: 'Deezer',
        'smart fit': 'Smart Fit',
        gympass: 'Gympass',
        wellhub: 'Wellhub',
        alura: 'Alura',
        coursera: 'Coursera',
    };
    const lower = name.toLowerCase();
    if (specialCases[lower]) {
        return specialCases[lower];
    }
    // Capitalização padrão: primeira letra de cada palavra
    return name
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}
//# sourceMappingURL=string.js.map