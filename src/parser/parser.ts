import { settings } from "../settings";
import { Token, TokenType } from "../types";
import * as Parse from "./types";
import { parse } from "./parse";
import { parseValidStatements } from "./parseValidStatements";

const debugMode = true;
let cursor: number = 0;
let tokens: Token[];

export function parser(_tokens: Token[]) {
  let ast: Parse.Ast = {
    type: "File",
    errors: [],
    program: {
      type: "Program",
      sourceType: "module",
      body: []
    },
    comments: []
  };
  _tokens.forEach((token) => {
    if (token.type == TokenType.Comment) {
      ast.comments.push({
        type: "CommentLine",
        value: token.value
      });
    }
    if (token.type == TokenType.BlockComment) {
      ast.comments.push({
        type: "CommentBlock",
        value: token.value
      });
    }
  });
  cursor = 0;
  tokens = _tokens.filter(
    (token) => token.type != TokenType.NewLine && token.type != TokenType.Comment && token.type != TokenType.BlockComment
  );
  debug("parsing:", tokens);
  ast.program.body.push(...parseValidStatements(TokenType.EOF));
  return ast;
}

export function createIdentifier(name: string): Parse.IdentifierNode {
  name = `ss_local_${name}`;
  return {
    type: "Identifier",
    name
  };
}
export function debugLine() {
  if (debugMode) console.log("\n");
}
export function debug(...values: any[]) {
  if (debugMode) console.log("PARSER_DEBUG_SESSION: ".replace("\n", "\\n"), ...values);
}

export function current() {
  return tokens[cursor];
}

export function next(add = 1) {
  return tokens[cursor + add];
}

export function eatToken(tokenType: TokenType) {
  if (tokenType == current().type) {
    cursor++;
  } else err(`000: Unexpected value ${TokenType[current().type]}, expected ${TokenType[tokenType]}`, "eatToken", "syntax");
}

export function err(msg: string, msg2: string, type: "syntax" | "domain" | "type") {
  throw new Error(`[${type} error at token ${cursor}]\n(${msg2})\n\n${msg}`);
}
