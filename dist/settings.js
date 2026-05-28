"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.settings = void 0;
var types_1 = require("./types");
exports.settings = {
    binaryOperators: ["+", "-", "*", "/", "$", "^", "√", "root"],
    logicalOperators: ["||", "&&"],
    parseSecondOperators: ["√", "sqrt", "^"],
    maxRepetition: 100,
    reservedKeywords: {
        if: types_1.TokenType.IdentifierIf,
        else: types_1.TokenType.IdentifierElse,
        const: types_1.TokenType.IdentifierConstant,
        export: types_1.TokenType.IdentifierExport,
        import: types_1.TokenType.IdentifierImport,
        return: types_1.TokenType.IdentifierReturn
    }
};
//# sourceMappingURL=settings.js.map