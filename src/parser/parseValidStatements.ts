import * as Parse from "./types";
import { parse } from "./parse";
import { settings } from "../settings";
import { TokenType } from "../types";
import { binaryExpressions } from "./binaryExpressions";
import { current, next, eatToken, err } from "./parser";

export function parseValidStatements(end: TokenType) {
  let result: Parse.ValidStatementNode[] = [];
  let oldType;
  let repetition = 0;
  while (current().type != end) {
    if (current().type == oldType) {
      repetition++;
    } else {
      repetition = 0;
    }
    oldType = current().type;
    if (repetition > settings.maxRepetition) {
      err("020: No valid statement found", "parseValidStatements.repetition > 100", "syntax");
    }
    const patterns: { condition: boolean; result: () => Parse.ValidStatementNode }[] = [
      {
        condition:
          current().type == TokenType.Identifier && next().type == TokenType.Identifier && next(2).type == TokenType.Equals,
        result: parse.parseVariableDeclaration
      },
      {
        condition: current().type == TokenType.Identifier && next().type == TokenType.Equals,
        result: parse.parseAssignmentExpression
      },
      {
        condition:
          current().type == TokenType.Identifier &&
          next().type == TokenType.Identifier &&
          next(2).type == TokenType.OpenParen,
        result: parse.parseFunctionAssignment
      },
      {
        condition: current().type == TokenType.IdentifierIf,
        result: parse.parseIfStatementDeclaration
      },
      {
        condition: current().type == TokenType.Identifier && next().type == TokenType.Dot,
        result: parse.parseCallExpression
      },
      {
        condition: current().type == TokenType.Identifier && next().type == TokenType.OpenParen,
        result: parse.parseCallExpression
      },
      {
        condition: current().type == TokenType.IdentifierReturn,
        result: () => {
          eatToken(TokenType.IdentifierReturn);
          return {
            type: "ReturnStatement",
            argument: binaryExpressions.parseExpression()
          };
        }
      }
    ];
    patterns.forEach((pattern) => {
      if (pattern.condition) {
        result.push(pattern.result());
        return;
      }
    });
    if (result.length == 0) {
      err("021: No valid statement found", "parseValidStatements.result.length == 0", "syntax");
    }
  }
  return result;
}
