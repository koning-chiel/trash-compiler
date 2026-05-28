import { Token, TokenType } from "../types";
import { createToken, debug } from "./lexer";

export function tokenizeSingleChar(char: string): Token | null {
  switch (char) {
    case "!":
      return createToken(char, TokenType.Not);
    case "=":
      return createToken(char, TokenType.Equals);
    case "(":
      return createToken(char, TokenType.OpenParen);
    case ")":
      return createToken(char, TokenType.CloseParen);
    case "[":
      return createToken(char, TokenType.OpenBracket);
    case "]":
      return createToken(char, TokenType.CloseBracket);
    case "{":
      return createToken(char, TokenType.OpenBrace);
    case "}":
      return createToken(char, TokenType.CloseBrace);
    case "<":
      return createToken(char, TokenType.OpenAngleBracket);
    case ">":
      return createToken(char, TokenType.CloseAngleBracket);
    case ",":
      return createToken(char, TokenType.Comma);
    case ".":
      return createToken(char, TokenType.Dot);
    case ":":
      return createToken(char, TokenType.Colon);
    case "^":
      return createToken(char, TokenType.Caret);
    case "\\":
      return createToken(char, TokenType.Backslash);
    case " ":
      debug("tokenizing whitespace, skipping char", char);
      return null;
    case "_":
      return createToken(char, TokenType.Underscore);
    case "\r":
      debug("tokenizing carriage return, skipping char", char);
      return null;
    // skip char (Carriage Return)
    case "\n":
      return createToken(char, TokenType.NewLine);
    default:
      debug("FATAL:", "UNKNOWN CHARACTER DETECTED:", char);
      throw new Error(`Unknown Character: ${JSON.stringify(char)}`);
  }
}
