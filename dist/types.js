"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenType = void 0;
var TokenType;
(function (TokenType) {
    // Literal Types
    TokenType[TokenType["NumericLiteral"] = 0] = "NumericLiteral";
    TokenType[TokenType["String"] = 1] = "String";
    TokenType[TokenType["Identifier"] = 2] = "Identifier";
    // Reserved keywords
    TokenType[TokenType["IdentifierIf"] = 3] = "IdentifierIf";
    TokenType[TokenType["IdentifierElse"] = 4] = "IdentifierElse";
    TokenType[TokenType["IdentifierConstant"] = 5] = "IdentifierConstant";
    TokenType[TokenType["IdentifierExport"] = 6] = "IdentifierExport";
    TokenType[TokenType["IdentifierImport"] = 7] = "IdentifierImport";
    TokenType[TokenType["IdentifierType"] = 8] = "IdentifierType";
    TokenType[TokenType["IdentifierReturn"] = 9] = "IdentifierReturn";
    // Grouping * Operators
    TokenType[TokenType["BinaryOperator"] = 10] = "BinaryOperator";
    TokenType[TokenType["LogicalOperator"] = 11] = "LogicalOperator";
    TokenType[TokenType["Equals"] = 12] = "Equals";
    TokenType[TokenType["OpenAngleBracket"] = 13] = "OpenAngleBracket";
    TokenType[TokenType["CloseAngleBracket"] = 14] = "CloseAngleBracket";
    TokenType[TokenType["OpenParen"] = 15] = "OpenParen";
    TokenType[TokenType["CloseParen"] = 16] = "CloseParen";
    TokenType[TokenType["OpenBracket"] = 17] = "OpenBracket";
    TokenType[TokenType["CloseBracket"] = 18] = "CloseBracket";
    TokenType[TokenType["OpenBrace"] = 19] = "OpenBrace";
    TokenType[TokenType["CloseBrace"] = 20] = "CloseBrace";
    TokenType[TokenType["Colon"] = 21] = "Colon";
    TokenType[TokenType["Comma"] = 22] = "Comma";
    TokenType[TokenType["Dot"] = 23] = "Dot";
    TokenType[TokenType["Underscore"] = 24] = "Underscore";
    TokenType[TokenType["Caret"] = 25] = "Caret";
    TokenType[TokenType["Backslash"] = 26] = "Backslash";
    // Boolean Operators
    TokenType[TokenType["EqualTo"] = 27] = "EqualTo";
    TokenType[TokenType["NotEqualTo"] = 28] = "NotEqualTo";
    TokenType[TokenType["And"] = 29] = "And";
    TokenType[TokenType["Not"] = 30] = "Not";
    // Misc
    TokenType[TokenType["EOF"] = 31] = "EOF";
    TokenType[TokenType["NewLine"] = 32] = "NewLine";
    TokenType[TokenType["Comment"] = 33] = "Comment";
    TokenType[TokenType["BlockComment"] = 34] = "BlockComment";
})(TokenType || (exports.TokenType = TokenType = {}));
//# sourceMappingURL=types.js.map