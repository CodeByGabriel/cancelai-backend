/**
 * Parser para extratos PDF
 *
 * Extrai texto de PDFs e identifica transações usando padrões de regex.
 * SEGURANÇA: PDFs são processados em memória e descartados imediatamente.
 */
import type { ParseResult } from '../types/index.js';
import { BaseBankParser } from './base.js';
export declare class PDFParser extends BaseBankParser {
    readonly name = "PDF Parser";
    readonly supportedFormats: readonly ["pdf"];
    canParse(_content: string | Buffer, filename: string): boolean;
    parse(content: string | Buffer, filename: string): Promise<ParseResult>;
    /**
     * Detecta qual banco gerou o PDF
     */
    private detectBank;
    /**
     * Extrai transações do texto usando o padrão do banco
     */
    private extractTransactions;
    /**
     * Determina se é débito ou crédito
     */
    private determineType;
    /**
     * Limpa a descrição removendo ruídos comuns
     */
    private cleanDescription;
}
//# sourceMappingURL=pdf-parser.d.ts.map