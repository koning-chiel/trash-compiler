"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parse = void 0;
var types_1 = require("../types");
var binaryExpressions_1 = require("./binaryExpressions");
var parser_1 = require("./parser");
var parseValidStatements_1 = require("./parseValidStatements");
exports.parse = {
    parseVariableDeclaration: function () {
        (0, parser_1.eatToken)(types_1.TokenType.Identifier);
        var name = (0, parser_1.current)().value;
        (0, parser_1.eatToken)(types_1.TokenType.Identifier);
        (0, parser_1.eatToken)(types_1.TokenType.Equals);
        return {
            type: "VariableDeclaration",
            declarations: [
                {
                    type: "VariableDeclarator",
                    id: (0, parser_1.createIdentifier)(name),
                    init: binaryExpressions_1.binaryExpressions.parseExpression() // any type
                }
            ],
            kind: "let"
        };
    },
    parseFunctionAssignment: function () {
        (0, parser_1.eatToken)(types_1.TokenType.Identifier);
        var id = (0, parser_1.createIdentifier)((0, parser_1.current)().value);
        (0, parser_1.eatToken)(types_1.TokenType.Identifier);
        var params = [];
        (0, parser_1.eatToken)(types_1.TokenType.OpenParen);
        while ((0, parser_1.current)().type == types_1.TokenType.Identifier) {
            (0, parser_1.eatToken)(types_1.TokenType.Identifier);
            params.push((0, parser_1.createIdentifier)((0, parser_1.current)().value));
            (0, parser_1.eatToken)(types_1.TokenType.Identifier);
            if ((0, parser_1.current)().type == types_1.TokenType.Comma) {
                (0, parser_1.eatToken)(types_1.TokenType.Comma);
            }
        }
        (0, parser_1.eatToken)(types_1.TokenType.CloseParen);
        (0, parser_1.eatToken)(types_1.TokenType.OpenBrace);
        var result = {
            type: "FunctionDeclaration",
            id: id,
            generator: false,
            async: false,
            params: params,
            body: {
                type: "BlockStatement",
                body: (0, parseValidStatements_1.parseValidStatements)(types_1.TokenType.CloseBrace)
            },
            directives: []
        };
        (0, parser_1.eatToken)(types_1.TokenType.CloseBrace);
        return result;
    },
    parseIfStatementDeclaration: function () {
        (0, parser_1.eatToken)(types_1.TokenType.IdentifierIf);
        (0, parser_1.eatToken)(types_1.TokenType.OpenParen);
        var test = binaryExpressions_1.binaryExpressions.parseExpression();
        (0, parser_1.eatToken)(types_1.TokenType.CloseParen);
        (0, parser_1.eatToken)(types_1.TokenType.OpenBrace);
        var body = (0, parseValidStatements_1.parseValidStatements)(types_1.TokenType.CloseBrace);
        (0, parser_1.eatToken)(types_1.TokenType.CloseBrace);
        if ((0, parser_1.current)().type == types_1.TokenType.IdentifierElse) {
            (0, parser_1.eatToken)(types_1.TokenType.IdentifierElse);
            (0, parser_1.eatToken)(types_1.TokenType.OpenBrace);
            var result_1 = {
                type: "IfStatement",
                test: test,
                consequent: {
                    type: "BlockStatement",
                    body: body
                },
                alternate: {
                    type: "BlockStatement",
                    body: (0, parseValidStatements_1.parseValidStatements)(types_1.TokenType.CloseBrace)
                }
            };
            (0, parser_1.eatToken)(types_1.TokenType.CloseBrace);
            return result_1;
        }
        var result = {
            type: "IfStatement",
            test: test,
            consequent: {
                type: "BlockStatement",
                body: body
            }
        };
        return result;
    },
    parseAssignmentExpression: function () {
        var name = (0, parser_1.current)().value;
        (0, parser_1.eatToken)(types_1.TokenType.Identifier);
        (0, parser_1.eatToken)(types_1.TokenType.Equals);
        return {
            type: "ExpressionStatement",
            expression: {
                type: "AssignmentExpression",
                operator: "=",
                left: (0, parser_1.createIdentifier)(name),
                right: binaryExpressions_1.binaryExpressions.parseExpression()
            }
        };
    },
    // TODO
    parseCallExpression: function () {
        var memberExpression = exports.parse.parseMemberExpression();
        (0, parser_1.debug)(memberExpression);
        var elements = [];
        (0, parser_1.eatToken)(types_1.TokenType.OpenParen);
        while ((0, parser_1.current)().type !== types_1.TokenType.CloseParen) {
            if ((0, parser_1.current)().value == ",") {
                (0, parser_1.eatToken)(types_1.TokenType.Comma);
            }
            else
                elements.push(binaryExpressions_1.binaryExpressions.parseExpression());
        }
        (0, parser_1.eatToken)(types_1.TokenType.CloseParen);
        return {
            type: "CallExpression",
            callee: memberExpression,
            arguments: elements
        };
    },
    parseMemberExpression: function (obj) {
        var name = (0, parser_1.current)().value;
        (0, parser_1.eatToken)(types_1.TokenType.Identifier);
        if ((0, parser_1.current)().type == types_1.TokenType.Dot) {
            (0, parser_1.eatToken)(types_1.TokenType.Dot);
        }
        var memberExpressionObj = {
            type: "MemberExpression",
            object: obj,
            property: {
                type: "Identifier",
                name: name
            }
        };
        if (obj == undefined) {
            memberExpressionObj = (0, parser_1.createIdentifier)(name);
        }
        if ((0, parser_1.current)().type !== types_1.TokenType.Identifier) {
            return memberExpressionObj;
        }
        return exports.parse.parseMemberExpression(memberExpressionObj);
    }
};
//# sourceMappingURL=parse.js.map