import { settings } from "../settings";
import { TokenType } from "../types";
import { eatLiteral } from "./eatLitteral";
import { current, eatToken, createIdentifier, err } from "./parser";
import * as Parse from "./types";

export const binaryExpressions: {
  [key in "parseExpression" | "parseFourth" | "parseThird" | "parseSecond" | "parseFirst"]: () => Parse.ValueBranch;
} = {
  parseExpression: () => {
    let left: Parse.ValueBranch = binaryExpressions.parseFourth();
    type plusOrMinus = "+" | "-";
    while (current().value == "+" || current().value == "-") {
      const operator = current().value as plusOrMinus;
      eatToken(TokenType.BinaryOperator);
      let right = binaryExpressions.parseFourth();
      left = { type: "BinaryExpression", operator, left, right };
    }
    return left;
  },
  parseFourth: () => {
    let left: Parse.ValueBranch = binaryExpressions.parseThird();
    while (settings.logicalOperators.includes(current().value)) {
      const operator = current().value;
      eatToken(TokenType.LogicalOperator);
      let right = binaryExpressions.parseThird();
      left = { type: "LogicalExpression", operator, left, right };
    }
    return left;
  },
  parseThird: () => {
    let left: Parse.ValueBranch = binaryExpressions.parseSecond();
    while (
      current().value == "*" ||
      current().value == "/" ||
      current().value == "==" ||
      current().value == "!=" ||
      current().value == "<" ||
      current().value == ">" ||
      current().value == ">=" ||
      current().value == "<="
    ) {
      const operator = current().value;
      if (current().type != TokenType.BinaryOperator) {
        eatToken(current().type);
      } else {
        eatToken(TokenType.BinaryOperator);
      }
      let right = binaryExpressions.parseSecond();
      left = { type: "BinaryExpression", operator, left, right };
    }
    return left;
  },
  parseSecond: () => {
    let left: Parse.ValueBranch = binaryExpressions.parseFirst();
    let name: string = "";
    // settings.logicalOperators.includes(current().value)
    while (settings.parseSecondOperators.includes(current().value)) {
      if (current().value == "√" || current().value == "sqrt") {
        name = "sqrt";
      } else if (current().value == "^") {
        name = "pow";
      }
      eatToken(TokenType.BinaryOperator);
      let right = binaryExpressions.parseFirst();
      left = {
        type: "CallExpression",
        callee: {
          type: "MemberExpression",
          object: createIdentifier("Math"),
          property: createIdentifier(name)
        },
        arguments: [left, right]
      };
    }
    return left;
  },
  parseFirst: () => {
    if (current().type == TokenType.NumericLiteral) {
      return eatLiteral<Parse.ValueBranch>();
    }
    if (current().type == TokenType.OpenBracket) {
      return eatLiteral<Parse.ArrayExpressionNode>();
    }
    if (current().type == TokenType.String) {
      return eatLiteral<Parse.ObjectExpressionNode>();
    }
    if (current().type == TokenType.Identifier) {
      return eatLiteral<Parse.IdentifierNode>();
    }
    if (current().type == TokenType.OpenBrace) {
      return eatLiteral<Parse.ObjectExpressionNode>();
    }
    if (current().type == TokenType.BinaryOperator && current().value == "-") {
      eatToken(TokenType.BinaryOperator);
      return {
        type: "UnaryExpression",
        operator: "-",
        prefix: true,
        argument: eatLiteral<Parse.NumericLiteralNode>()
      };
    }
    if (current().type == TokenType.BinaryOperator && current().value == "$") {
      eatToken(TokenType.BinaryOperator);
      return {
        type: "UnaryExpression",
        operator: "typeof",
        prefix: true,
        argument: binaryExpressions.parseExpression()
      };
    }
    if (current().type == TokenType.OpenParen) {
      eatToken(TokenType.OpenParen);
      let expression = binaryExpressions.parseExpression();
      eatToken(TokenType.CloseParen);
      return expression;
    }
    err(`001: Unexpected value ${TokenType[current().type]}`, "binaryExpressions.parseFirst", "syntax");
    return eatLiteral<Parse.IdentifierNode>(); // type conflict
  }
};
