import * as Parse from "./types";
import { TokenType } from "../types";
import { binaryExpressions } from "./binaryExpressions";
import { current, eatToken, createIdentifier } from "./parser";

export function eatLiteral<Type>(): Type {
  let value = "";
  switch (current().type) {
    case TokenType.String:
      value = current().value;
      eatToken(TokenType.String);
      return {
        type: "StringLiteral",
        value
      } as Type;
    case TokenType.NumericLiteral:
      value = current().value;
      eatToken(TokenType.NumericLiteral);
      return {
        type: "NumericLiteral",
        value: value as unknown as number
      } as Type;
    case TokenType.Identifier:
      value = current().value;
      eatToken(TokenType.Identifier);
      return createIdentifier(value) as Type;
    case TokenType.OpenBracket:
      let arrayResult: Parse.ArrayExpressionNode = {
        type: "ArrayExpression",
        elements: []
      };
      eatToken(TokenType.OpenBracket);
      while (current().type !== TokenType.CloseBracket) {
        if (current().value == ",") {
          eatToken(TokenType.Comma);
        } else arrayResult.elements.push(binaryExpressions.parseExpression());
      }
      eatToken(TokenType.CloseBracket);
      return arrayResult as Type;
    case TokenType.OpenBrace:
      let objectResult: Parse.ObjectExpressionNode = {
        type: "ObjectExpression",
        properties: []
      };
      eatToken(TokenType.OpenBrace);
      let objectKey;
      let objectValue;
      while (current().type !== TokenType.CloseBrace) {
        objectKey = eatLiteral<Parse.ObjectKeyNode>();
        eatToken(TokenType.Colon);
        objectValue = binaryExpressions.parseExpression();
        if (current().type != TokenType.CloseBrace) {
          eatToken(TokenType.Comma);
        }
        objectResult.properties.push({
          type: "ObjectProperty",
          method: false,
          computed: false,
          key: objectKey as Parse.ObjectKeyNode,
          value: objectValue as Parse.LiteralNode
        });
      }
      eatToken(TokenType.CloseBrace);
      return objectResult as Type;
  }
  return binaryExpressions.parseExpression() as Type;
}
