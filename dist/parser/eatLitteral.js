"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.eatLiteral = void 0;
var types_1 = require("../types");
var binaryExpressions_1 = require("./binaryExpressions");
var parser_1 = require("./parser");
function eatLiteral() {
    var value = "";
    switch ((0, parser_1.current)().type) {
        case types_1.TokenType.String:
            value = (0, parser_1.current)().value;
            (0, parser_1.eatToken)(types_1.TokenType.String);
            return {
                type: "StringLiteral",
                value: value
            };
        case types_1.TokenType.NumericLiteral:
            value = (0, parser_1.current)().value;
            (0, parser_1.eatToken)(types_1.TokenType.NumericLiteral);
            return {
                type: "NumericLiteral",
                value: value
            };
        case types_1.TokenType.Identifier:
            value = (0, parser_1.current)().value;
            (0, parser_1.eatToken)(types_1.TokenType.Identifier);
            return (0, parser_1.createIdentifier)(value);
        case types_1.TokenType.OpenBracket:
            var arrayResult = {
                type: "ArrayExpression",
                elements: []
            };
            (0, parser_1.eatToken)(types_1.TokenType.OpenBracket);
            while ((0, parser_1.current)().type !== types_1.TokenType.CloseBracket) {
                if ((0, parser_1.current)().value == ",") {
                    (0, parser_1.eatToken)(types_1.TokenType.Comma);
                }
                else
                    arrayResult.elements.push(binaryExpressions_1.binaryExpressions.parseExpression());
            }
            (0, parser_1.eatToken)(types_1.TokenType.CloseBracket);
            return arrayResult;
        case types_1.TokenType.OpenBrace:
            var objectResult = {
                type: "ObjectExpression",
                properties: []
            };
            (0, parser_1.eatToken)(types_1.TokenType.OpenBrace);
            var objectKey = void 0;
            var objectValue = void 0;
            while ((0, parser_1.current)().type !== types_1.TokenType.CloseBrace) {
                objectKey = eatLiteral();
                (0, parser_1.eatToken)(types_1.TokenType.Colon);
                objectValue = binaryExpressions_1.binaryExpressions.parseExpression();
                if ((0, parser_1.current)().type != types_1.TokenType.CloseBrace) {
                    (0, parser_1.eatToken)(types_1.TokenType.Comma);
                }
                objectResult.properties.push({
                    type: "ObjectProperty",
                    method: false,
                    computed: false,
                    key: objectKey,
                    value: objectValue
                });
            }
            (0, parser_1.eatToken)(types_1.TokenType.CloseBrace);
            return objectResult;
    }
    return binaryExpressions_1.binaryExpressions.parseExpression();
}
exports.eatLiteral = eatLiteral;
//# sourceMappingURL=eatLitteral.js.map