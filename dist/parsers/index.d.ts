/**
 * Gerenciador de Parsers
 *
 * Coordena múltiplos parsers e escolhe o mais apropriado para cada arquivo.
 */
import type { ParseResult, Transaction } from '../types/index.js';
/**
 * Interface para arquivo a ser processado
 */
export interface FileToProcess {
    filename: string;
    content: Buffer;
    mimetype: string;
}
/**
 * Processa múltiplos arquivos de extrato
 *
 * SEGURANÇA: Cada arquivo é processado independentemente e descartado após uso.
 */
export declare function parseStatements(files: FileToProcess[]): Promise<{
    transactions: Transaction[];
    results: ParseResult[];
}>;
export { CSVParser } from './csv-parser.js';
export { PDFParser } from './pdf-parser.js';
export type { BankParser } from './base.js';
//# sourceMappingURL=index.d.ts.map