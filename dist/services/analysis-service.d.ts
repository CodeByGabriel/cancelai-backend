/**
 * Serviço de Análise de Extratos
 *
 * Orquestra o processo completo: parsing → detecção → resultado.
 * SEGURANÇA: Todos os dados são processados em memória e descartados.
 */
import type { AnalysisResult } from '../types/index.js';
import { type FileToProcess } from '../parsers/index.js';
/**
 * Resultado do serviço de análise
 */
export interface AnalysisServiceResult {
    success: boolean;
    result?: AnalysisResult;
    errors: string[];
    warnings: string[];
}
/**
 * Analisa arquivos de extrato e retorna assinaturas detectadas
 *
 * @param files - Arquivos de extrato (PDF ou CSV)
 * @returns Resultado da análise com assinaturas detectadas
 */
export declare function analyzeStatements(files: FileToProcess[]): Promise<AnalysisServiceResult>;
//# sourceMappingURL=analysis-service.d.ts.map