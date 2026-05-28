"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tokenizeSingleChar = void 0;
var types_1 = require("../types");
var lexer_1 = require("./lexer");
function tokenizeSingleChar(char) {
    switch (char) {
        case "!":
            return (0, lexer_1.createToken)(char, types_1.TokenType.Not);
        case "=":
            return (0, lexer_1.createToken)(char, types_1.TokenType.Equals);
        case "(":
            return (0, lexer_1.createToken)(char, types_1.TokenType.OpenParen);
        case ")":
            return (0, lexer_1.createToken)(char, types_1.TokenType.CloseParen);
        case "[":
            return (0, lexer_1.createToken)(char, types_1.TokenType.OpenBracket);
        case "]":
            return (0, lexer_1.createToken)(char, types_1.TokenType.CloseBracket);
        case "{":
            return (0, lexer_1.createToken)(char, types_1.TokenType.OpenBrace);
        case "}":
            return (0, lexer_1.createToken)(char, types_1.TokenType.CloseBrace);
        case "<":
            return (0, lexer_1.createToken)(char, types_1.TokenType.OpenAngleBracket);
        case ">":
            return (0, lexer_1.createToken)(char, types_1.TokenType.CloseAngleBracket);
        case ",":
            return (0, lexer_1.createToken)(char, types_1.TokenType.Comma);
        case ".":
            return (0, lexer_1.createToken)(char, types_1.TokenType.Dot);
        case ":":
            return (0, lexer_1.createToken)(char, types_1.TokenType.Colon);
        case "^":
            return (0, lexer_1.createToken)(char, types_1.TokenType.Caret);
        case "\\":
            return (0, lexer_1.createToken)(char, types_1.TokenType.Backslash);
        case " ":
            (0, lexer_1.debug)("tokenizing whitespace, skipping char", char);
            return null;
        case "_":
            return (0, lexer_1.createToken)(char, types_1.TokenType.Underscore);
        case "\r":
            (0, lexer_1.debug)("tokenizing carriage return, skipping char", char);
            return null;
        // skip char (Carriage Return)
        case "\n":
            return (0, lexer_1.createToken)(char, types_1.TokenType.NewLine);
        default:
            (0, lexer_1.debug)("FATAL:", "UNKNOWN CHARACTER DETECTED:", char);
            throw new Error("Unknown Character: ".concat(JSON.stringify(char)));
    }
}
exports.tokenizeSingleChar = tokenizeSingleChar;
//# sourceMappingURL=tokenizeSingleChar.js.map