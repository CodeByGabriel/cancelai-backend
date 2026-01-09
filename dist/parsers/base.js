"use strict";
/**
 * Parser base abstrato para extratos bancários
 *
 * Define a interface comum para todos os parsers de banco.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseBankParser = void 0;
/**
 * Classe base abstrata com funcionalidades comuns
 */
class BaseBankParser {
    /**
     * Cria um resultado de sucesso
     */
    createSuccessResult(transactions, warnings = []) {
        return {
            success: true,
            transactions,
            bankDetected: this.name,
            errors: [],
            warnings,
        };
    }
    /**
     * Cria um resultado de erro
     */
    createErrorResult(errors) {
        return {
            success: false,
            transactions: [],
            bankDetected: this.name,
            errors,
            warnings: [],
        };
    }
    /**
     * Cria uma transação normalizada
     */
    createTransaction(date, description, amount, type) {
        return {
            date,
            description: description.trim(),
            originalDescription: description,
            amount: Math.abs(amount),
            type,
            source: this.name,
        };
    }
}
exports.BaseBankParser = BaseBankParser;
//# sourceMappingURL=base.js.map