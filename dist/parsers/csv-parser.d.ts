/**
 * Parser genérico para extratos CSV
 *
 * Suporta múltiplos formatos de bancos brasileiros com detecção automática.
 * SEGURANÇA: Não armazena dados, processa em streaming quando possível.
 */
import type { ParseResult } from '../types/index.js';
import { BaseBankParser } from './base.js';
export declare class CSVParser extends BaseBankParser {
    readonly name = "CSV Parser";
    readonly supportedFormats: readonly ["csv"];
    canParse(content: string | Buffer, filename: string): boolean;
    parse(content: string | Buffer, filename: string): Promise<ParseResult>;
    /**
     * Detecta o delimitador usado no CSV
     */
    private detectDelimiter;
    /**
     * Detecta qual banco gerou o extrato
     */
    private detectBank;
    /**
     * Mapeamento de nomes de exibição para bancos
     */
    private static readonly BANK_DISPLAY_NAMES;
    /**
     * Retorna o nome do banco detectado
     */
    private detectBankName;
    /**
     * Encontra os índices das colunas baseado no mapeamento
     */
    private findColumnIndexes;
    /**
     * Processa uma linha do CSV em uma transação
     */
    private parseRecord;
}
//# sourceMappingURL=csv-parser.d.ts.map