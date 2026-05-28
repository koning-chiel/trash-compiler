"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseValidStatements = void 0;
var parse_1 = require("./parse");
var settings_1 = require("../settings");
var types_1 = require("../types");
var binaryExpressions_1 = require("./binaryExpressions");
var parser_1 = require("./parser");
function parseValidStatements(end) {
    var result = [];
    var oldType;
    var repetition = 0;
    while ((0, parser_1.current)().type != end) {
        if ((0, parser_1.current)().type == oldType) {
            repetition++;
        }
        else {
            repetition = 0;
        }
        oldType = (0, parser_1.current)().type;
        if (repetition > settings_1.settings.maxRepetition) {
            (0, parser_1.err)("020: No valid statement found", "parseValidStatements.repetition > 100", "syntax");
        }
        var patterns = [
            {
                condition: (0, parser_1.current)().type == types_1.TokenType.Identifier && (0, parser_1.next)().type == types_1.TokenType.Identifier && (0, parser_1.next)(2).type == types_1.TokenType.Equals,
                result: parse_1.parse.parseVariableDeclaration
            },
            {
                condition: (0, parser_1.current)().type == types_1.TokenType.Identifier && (0, parser_1.next)().type == types_1.TokenType.Equals,
                result: parse_1.parse.parseAssignmentExpression
            },
            {
                condition: (0, parser_1.current)().type == types_1.TokenType.Identifier &&
                    (0, parser_1.next)().type == types_1.TokenType.Identifier &&
                    (0, parser_1.next)(2).type == types_1.TokenType.OpenParen,
                result: parse_1.parse.parseFunctionAssignment
            },
            {
                condition: (0, parser_1.current)().type == types_1.TokenType.IdentifierIf,
                result: parse_1.parse.parseIfStatementDeclaration
            },
            {
                condition: (0, parser_1.current)().type == types_1.TokenType.Identifier && (0, parser_1.next)().type == types_1.TokenType.Dot,
                result: parse_1.parse.parseCallExpression
            },
            {
                condition: (0, parser_1.current)().type == types_1.TokenType.Identifier && (0, parser_1.next)().type == types_1.TokenType.OpenParen,
                result: parse_1.parse.parseCallExpression
            },
            {
                condition: (0, parser_1.current)().type == types_1.TokenType.IdentifierReturn,
                result: function () {
                    (0, parser_1.eatToken)(types_1.TokenType.IdentifierReturn);
                    return {
                        type: "ReturnStatement",
                        argument: binaryExpressions_1.binaryExpressions.parseExpression()
                    };
                }
            }
        ];
        patterns.forEach(function (pattern) {
            if (pattern.condition) {
                result.push(pattern.result());
                return;
            }
        });
        if (result.length == 0) {
            (0, parser_1.err)("021: No valid statement found", "parseValidStatements.result.length == 0", "syntax");
        }
    }
    return result;
}
exports.parseValidStatements = parseValidStatements;
//# sourceMappingURL=parseValidStatements.js.map