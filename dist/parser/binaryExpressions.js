"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.binaryExpressions = void 0;
var settings_1 = require("../settings");
var types_1 = require("../types");
var eatLitteral_1 = require("./eatLitteral");
var parser_1 = require("./parser");
exports.binaryExpressions = {
    parseExpression: function () {
        var left = exports.binaryExpressions.parseFourth();
        while ((0, parser_1.current)().value == "+" || (0, parser_1.current)().value == "-") {
            var operator = (0, parser_1.current)().value;
            (0, parser_1.eatToken)(types_1.TokenType.BinaryOperator);
            var right = exports.binaryExpressions.parseFourth();
            left = { type: "BinaryExpression", operator: operator, left: left, right: right };
        }
        return left;
    },
    parseFourth: function () {
        var left = exports.binaryExpressions.parseThird();
        while (settings_1.settings.logicalOperators.includes((0, parser_1.current)().value)) {
            var operator = (0, parser_1.current)().value;
            (0, parser_1.eatToken)(types_1.TokenType.LogicalOperator);
            var right = exports.binaryExpressions.parseThird();
            left = { type: "LogicalExpression", operator: operator, left: left, right: right };
        }
        return left;
    },
    parseThird: function () {
        var left = exports.binaryExpressions.parseSecond();
        while ((0, parser_1.current)().value == "*" ||
            (0, parser_1.current)().value == "/" ||
            (0, parser_1.current)().value == "==" ||
            (0, parser_1.current)().value == "!=" ||
            (0, parser_1.current)().value == "<" ||
            (0, parser_1.current)().value == ">" ||
            (0, parser_1.current)().value == ">=" ||
            (0, parser_1.current)().value == "<=") {
            var operator = (0, parser_1.current)().value;
            if ((0, parser_1.current)().type != types_1.TokenType.BinaryOperator) {
                (0, parser_1.eatToken)((0, parser_1.current)().type);
            }
            else {
                (0, parser_1.eatToken)(types_1.TokenType.BinaryOperator);
            }
            var right = exports.binaryExpressions.parseSecond();
            left = { type: "BinaryExpression", operator: operator, left: left, right: right };
        }
        return left;
    },
    parseSecond: function () {
        var left = exports.binaryExpressions.parseFirst();
        var name = "";
        // settings.logicalOperators.includes(current().value)
        while (settings_1.settings.parseSecondOperators.includes((0, parser_1.current)().value)) {
            if ((0, parser_1.current)().value == "√" || (0, parser_1.current)().value == "sqrt") {
                name = "sqrt";
            }
            else if ((0, parser_1.current)().value == "^") {
                name = "pow";
            }
            (0, parser_1.eatToken)(types_1.TokenType.BinaryOperator);
            var right = exports.binaryExpressions.parseFirst();
            left = {
                type: "CallExpression",
                callee: {
                    type: "MemberExpression",
                    object: (0, parser_1.createIdentifier)("Math"),
                    property: (0, parser_1.createIdentifier)(name)
                },
                arguments: [left, right]
            };
        }
        return left;
    },
    parseFirst: function () {
        if ((0, parser_1.current)().type == types_1.TokenType.NumericLiteral) {
            return (0, eatLitteral_1.eatLiteral)();
        }
        if ((0, parser_1.current)().type == types_1.TokenType.OpenBracket) {
            return (0, eatLitteral_1.eatLiteral)();
        }
        if ((0, parser_1.current)().type == types_1.TokenType.String) {
            return (0, eatLitteral_1.eatLiteral)();
        }
        if ((0, parser_1.current)().type == types_1.TokenType.Identifier) {
            return (0, eatLitteral_1.eatLiteral)();
        }
        if ((0, parser_1.current)().type == types_1.TokenType.OpenBrace) {
            return (0, eatLitteral_1.eatLiteral)();
        }
        if ((0, parser_1.current)().type == types_1.TokenType.BinaryOperator && (0, parser_1.current)().value == "-") {
            (0, parser_1.eatToken)(types_1.TokenType.BinaryOperator);
            return {
                type: "UnaryExpression",
                operator: "-",
                prefix: true,
                argument: (0, eatLitteral_1.eatLiteral)()
            };
        }
        if ((0, parser_1.current)().type == types_1.TokenType.BinaryOperator && (0, parser_1.current)().value == "$") {
            (0, parser_1.eatToken)(types_1.TokenType.BinaryOperator);
            return {
                type: "UnaryExpression",
                operator: "typeof",
                prefix: true,
                argument: exports.binaryExpressions.parseExpression()
            };
        }
        if ((0, parser_1.current)().type == types_1.TokenType.OpenParen) {
            (0, parser_1.eatToken)(types_1.TokenType.OpenParen);
            var expression = exports.binaryExpressions.parseExpression();
            (0, parser_1.eatToken)(types_1.TokenType.CloseParen);
            return expression;
        }
        (0, parser_1.err)("001: Unexpected value ".concat(types_1.TokenType[(0, parser_1.current)().type]), "binaryExpressions.parseFirst", "syntax");
        return (0, eatLitteral_1.eatLiteral)(); // type conflict
    }
};
//# sourceMappingURL=binaryExpressions.js.map