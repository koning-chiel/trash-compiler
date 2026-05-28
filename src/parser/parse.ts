import * as Parse from "./types";
import { TokenType } from "../types";
import { binaryExpressions } from "./binaryExpressions";
import { eatToken, current, createIdentifier, next, debug } from "./parser";
import { parseValidStatements } from "./parseValidStatements";
import { Token } from "prismjs";

export const parse: {
  parseVariableDeclaration: () => Parse.VariableDeclarationNode;
  parseAssignmentExpression: () => Parse.ExpressionStatementNode;
  parseFunctionAssignment: () => Parse.FunctionDeclarationNode;
  parseIfStatementDeclaration: () => Parse.IfStatementNode;
  parseCallExpression: () => Parse.CallExpressionNode;
  parseMemberExpression: (
    obj?: Parse.MemberExpressionNode | Parse.IdentifierNode
  ) => Parse.MemberExpressionNode | Parse.IdentifierNode;
} = {
  parseVariableDeclaration: () => {
    eatToken(TokenType.Identifier);
    const name: string = current().value;
    eatToken(TokenType.Identifier);
    eatToken(TokenType.Equals);
    return {
      type: "VariableDeclaration",
      declarations: [
        {
          type: "VariableDeclarator",
          id: createIdentifier(name),
          init: binaryExpressions.parseExpression() // any type
        }
      ],
      kind: "let"
    };
  },
  parseFunctionAssignment: () => {
    eatToken(TokenType.Identifier);
    const id: Parse.IdentifierNode = createIdentifier(current().value);
    eatToken(TokenType.Identifier);
    let params: Parse.IdentifierNode[] = [];
    eatToken(TokenType.OpenParen);
    while (current().type == TokenType.Identifier) {
      eatToken(TokenType.Identifier);
      params.push(createIdentifier(current().value));
      eatToken(TokenType.Identifier);
      if (current().type == TokenType.Comma) {
        eatToken(TokenType.Comma);
      }
    }
    eatToken(TokenType.CloseParen);
    eatToken(TokenType.OpenBrace);
    const result: Parse.FunctionDeclarationNode = {
      type: "FunctionDeclaration",
      id,
      generator: false,
      async: false,
      params,
      body: {
        type: "BlockStatement",
        body: parseValidStatements(TokenType.CloseBrace)
      },
      directives: []
    };
    eatToken(TokenType.CloseBrace);
    return result;
  },
  parseIfStatementDeclaration: () => {
    eatToken(TokenType.IdentifierIf);
    eatToken(TokenType.OpenParen);
    const test = binaryExpressions.parseExpression();
    eatToken(TokenType.CloseParen);
    eatToken(TokenType.OpenBrace);
    const body = parseValidStatements(TokenType.CloseBrace);
    eatToken(TokenType.CloseBrace);
    if (current().type == TokenType.IdentifierElse) {
      eatToken(TokenType.IdentifierElse);
      eatToken(TokenType.OpenBrace);
      const result: Parse.IfStatementNode = {
        type: "IfStatement",
        test,
        consequent: {
          type: "BlockStatement",
          body
        },
        alternate: {
          type: "BlockStatement",
          body: parseValidStatements(TokenType.CloseBrace)
        }
      };
      eatToken(TokenType.CloseBrace);
      return result;
    }
    const result: Parse.IfStatementNode = {
      type: "IfStatement",
      test,
      consequent: {
        type: "BlockStatement",
        body
      }
    };
    return result;
  },
  parseAssignmentExpression: () => {
    let name = current().value;
    eatToken(TokenType.Identifier);
    eatToken(TokenType.Equals);
    return {
      type: "ExpressionStatement",
      expression: {
        type: "AssignmentExpression",
        operator: "=",
        left: createIdentifier(name),
        right: binaryExpressions.parseExpression()
      }
    };
  },
  // TODO
  parseCallExpression() {
    let memberExpression = parse.parseMemberExpression();
    debug(memberExpression);
    let elements: Parse.ValueBranch[] = [];
    eatToken(TokenType.OpenParen);
    while (current().type !== TokenType.CloseParen) {
      if (current().value == ",") {
        eatToken(TokenType.Comma);
      } else elements.push(binaryExpressions.parseExpression());
    }
    eatToken(TokenType.CloseParen);
    return {
      type: "CallExpression",
      callee: memberExpression,
      arguments: elements
    } as Parse.CallExpressionNode;
  },
  parseMemberExpression(obj?: Parse.MemberExpressionNode | Parse.IdentifierNode) {
    let name = current().value;
    eatToken(TokenType.Identifier);
    if (current().type == TokenType.Dot) {
      eatToken(TokenType.Dot);
    }
    let memberExpressionObj: Parse.MemberExpressionNode | Parse.IdentifierNode = {
      type: "MemberExpression",
      object: obj,
      property: {
        type: "Identifier",
        name
      }
    };
    if (obj == undefined) {
      memberExpressionObj = createIdentifier(name);
    }
    if (current().type !== TokenType.Identifier) {
      return memberExpressionObj;
    }
    return parse.parseMemberExpression(memberExpressionObj);
  }
};
