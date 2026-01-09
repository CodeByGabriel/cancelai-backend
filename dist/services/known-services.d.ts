/**
 * Módulo de Serviços Conhecidos - MOAT do Cancelaí
 *
 * Este módulo é um ativo estratégico do produto. Contém:
 * - Lista curada de 80+ serviços de assinatura brasileiros
 * - Aliases e variações de nomes encontrados em extratos reais
 * - URLs de cancelamento verificadas
 * - Instruções manuais quando necessário
 * - Categorização para UX
 *
 * DECISÃO DE DESIGN:
 * - Mantido em arquivo separado para fácil manutenção
 * - Estrutura tipada para evitar erros
 * - Aliases normalizados (lowercase) para matching eficiente
 *
 * COMO ADICIONAR NOVOS SERVIÇOS:
 * 1. Adicione entrada no objeto KNOWN_SERVICES
 * 2. Liste todos os aliases encontrados em extratos bancários
 * 3. Verifique a URL de cancelamento
 * 4. Teste com extratos reais
 *
 * ÚLTIMA ATUALIZAÇÃO: Janeiro 2024
 * TOTAL DE SERVIÇOS: 80+
 */
import type { SubscriptionCategory } from '../types/index.js';
/**
 * Definição de um serviço conhecido
 */
export interface KnownService {
    /** Nome canônico para exibição */
    readonly canonicalName: string;
    /** Aliases encontrados em extratos (lowercase, sem acentos) */
    readonly aliases: readonly string[];
    /** Categoria do serviço */
    readonly category: SubscriptionCategory;
    /** URL de cancelamento (quando disponível online) */
    readonly cancelUrl?: string;
    /** Instruções de cancelamento manual */
    readonly cancelInstructions?: string;
    /** Faixa de preço típica (para validação de valores) */
    readonly typicalPriceRange?: {
        readonly min: number;
        readonly max: number;
    };
    /** Indica se é um serviço muito comum (aumenta confiança) */
    readonly isPopular?: boolean;
}
/**
 * Base de dados de serviços conhecidos
 *
 * IMPORTANTE: Aliases devem estar em lowercase e sem acentos
 * O matching é feito com normalização automática
 *
 * Aliases reais coletados de:
 * - Faturas Nubank, PicPay, Mercado Pago
 * - Extratos Itaú, Bradesco, BB, Santander
 * - Relatórios de usuários brasileiros
 */
export declare const KNOWN_SERVICES: Record<string, KnownService>;
/**
 * Verifica se a descrição indica parcelamento
 */
export declare function isInstallmentPayment(description: string): boolean;
/**
 * Encontra um serviço conhecido pela descrição
 *
 * Usa heurísticas inteligentes:
 * 1. Primeiro tenta match direto
 * 2. Depois tenta remover prefixo de gateway (GOOGLE X -> X)
 * 3. Usa matching parcial para aliases longos
 *
 * @param description - Descrição da transação
 * @returns Serviço encontrado ou null
 */
export declare function findKnownService(description: string): KnownService | null;
/**
 * Verifica se um valor está na faixa típica de um serviço
 */
export declare function isValueInTypicalRange(service: KnownService, value: number): boolean;
/**
 * Retorna instruções de cancelamento formatadas
 */
export declare function getCancelInstructions(service: KnownService): string;
/**
 * Lista todos os serviços conhecidos
 */
export declare function getAllKnownServices(): KnownService[];
/**
 * Retorna estatísticas do banco de serviços
 */
export declare function getServiceStats(): {
    total: number;
    byCategory: Record<string, number>;
    popular: number;
    totalAliases: number;
};
/**
 * Exporta lista simplificada para uso em APIs públicas
 */
export declare function getPublicServiceList(): Array<{
    name: string;
    category: string;
    hasOnlineCancellation: boolean;
}>;
//# sourceMappingURL=known-services.d.ts.map