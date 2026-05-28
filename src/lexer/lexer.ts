import { settings } from "../settings";
import { isNumber, isAlphabetical } from "../utils";
import { Token, TokenType } from "../types";
import * as tokenizer from "./types";
import { handleComments } from "./comments";
import { tokenizeSingleChar } from "./tokenizeSingleChar";
import { create } from "domain";

export let currentState: { type: tokenizer.StateType };
export let nextChar: string;
export let currentChar: string;
export let temp: string;

const debugMode = false;
const stateType = tokenizer.StateType;
const endScriptChar = "\x1f";

let tokens: Token[];
let skipNextChar = false;
let done = false;

export function lexer(sourceCode: string): Token[] {
  temp = "";
  tokens = [createToken("\n", TokenType.NewLine)];
  currentState = { type: stateType.none };
  const src = (sourceCode.replace(endScriptChar, "") + endScriptChar).split("");
  src.forEach((char, index) => {
    done = false;
    currentChar = char;
    debugLine();
    debug(`lexing char: (${char}), at index ${index}, in state ${stateType[currentState.type]}`);
    nextChar = src[index + 1];
    let strings: { name: tokenizer.StateType; char: string }[] = [
      { char: '"', name: stateType.string },
      { char: "`", name: stateType.templateString },
      { char: "'", name: stateType.characterString }
    ];
    if (skipNextChar) {
      debug("current char skipped, because last char requested");
      skipChar();
    }
    skipNextChar = false;
    let stringType: { name: tokenizer.StateType; char: string } = { name: stateType.none, char: "null" };
    if (char == endScriptChar) {
      debug("endScriptChar reached, terminating process");
      if (isState(stateType.identifier)) {
        endState(TokenType.Identifier);
      }
      if (isState(stateType.number)) {
        temp = temp.replace(" ", "");
        endState(TokenType.NumericLiteral);
      }
      if (isState(stateType.string)) {
        endState(TokenType.String);
      }
      tokens.push(createToken("EOF", TokenType.EOF));
      skipChar();
    }
    if (done) return;
    handleComments();
    if (done) return;
    strings.forEach((stringObj) => {
      if (char == stringObj.char) {
        debug("string detected:", stringObj);
        stringType = stringObj;
      }
    });
    if (stringType.name !== stateType.none) {
      if (isState(stringType.name)) {
        if (char == stringType.char) {
          endState(TokenType.String);
        } else {
          debug("tokenizing stringable char, adding to temp");
          temp += char;
        }
        skipChar();
      } else if (char == stringType.char) {
        if (isState(stateType.identifier)) {
          endState(TokenType.Identifier);
        } else if (isState(stateType.number)) {
          temp = temp.replace(" ", "");
          endState(TokenType.NumericLiteral);
        }
        startState(stringType.name);
        skipChar();
      }
    }
    if (done) return;
    if (!isAlphabetical(char) && isState(stateType.identifier)) {
      debug("not-valid identifier char detected, ending state identifier");
      endState(TokenType.Identifier);
    }
    if (done) return;
    if (isNumber(char)) {
      debug("number char detected, added to temp");
      temp += char;
      if (!isState(stateType.number) && !isState(stateType.string)) {
        startState(stateType.number);
      } else {
        skipChar();
      }
    } else if (isState(stateType.number)) {
      debug("not-valid number char detected, ending state number");
      temp = temp.replace(" ", "");
      endState(TokenType.NumericLiteral);
    }
    if (done) return;
    if (isAlphabetical(char)) {
      if (!isState(stateType.identifier) && !isState(stateType.string)) {
        debug("alphabetical char detected, starting state identifier");
        startState(stateType.identifier);
      }
      debug("alphabetical char detected, added to temp");
      temp += char;
      skipChar();
    }
    if (done) return;
    if (isState(stateType.none)) {
      switch (char) {
        case "=":
          if (nextChar == "=") {
            startState(stateType.equalTo);
            skipChar();
          }
          break;
        case "!":
          if (nextChar == "=") {
            startState(stateType.notEqualTo);
            skipChar();
          }
          break;
        case "&":
          if (nextChar == "&") {
            startState(stateType.booleanAnd);
            skipChar();
          }
          break;
        case "|":
          if (nextChar == "|") {
            startState(stateType.booleanOr);
            skipChar();
          }
          break;
        case "<":
          if (nextChar == "=") {
            startState(stateType.lessThanOrEqualTo);
            skipChar();
          }
          break;
        case ">":
          if (nextChar == "=") {
            startState(stateType.higherThanOrEqualTo);
            skipChar();
          }
          break;
        case "/":
          if (nextChar == "*") {
            startState(stateType.blockComment);
            skipNext();
            skipChar();
          } else if (nextChar == "/") {
            startState(stateType.comment);
            skipNext();
            skipChar();
          }
          break;
        default:
          debug("no valid 2-char expression found");
          break;
      }
      if (done) return;
      if (settings.binaryOperators.includes(char)) {
        debug("binary operator detected");
        tokens.push(createToken(char, TokenType.BinaryOperator));
      } else if (settings.logicalOperators.includes(char)) {
        debug("logical operator detected");
        tokens.push(createToken(char, TokenType.LogicalOperator));
      } else if (tokenizeSingleChar(char) != null) {
        debug("single character detected");
        tokens.push(tokenizeSingleChar(char));
      }
    } else {
      // stateType !== none
      switch (currentState.type) {
        case stateType.equalTo:
          temp = "==";
          endState(TokenType.BinaryOperator);
          break;
        case stateType.notEqualTo:
          temp = "!=";
          endState(TokenType.BinaryOperator);
          break;
        case stateType.booleanAnd:
          temp = "&&";
          endState(TokenType.LogicalOperator);
          break;
        case stateType.booleanOr:
          temp = "||";
          endState(TokenType.LogicalOperator);
          break;
        case stateType.lessThanOrEqualTo:
          temp = "<=";
          endState(TokenType.BinaryOperator);
          break;
        case stateType.higherThanOrEqualTo:
          temp = ">=";
          endState(TokenType.BinaryOperator);
          break;
        default:
          break;
      }
    }
  });
  return tokens;
}

function startState(state: tokenizer.StateType) {
  debug(`starting state: ${stateType[state]}`);
  currentState.type = state;
}

export function endState(token?: TokenType, clearTemp = true) {
  if (token != undefined) {
    debug(`ending state: ${stateType[currentState.type]}, with token:`, token);
    if (isState(stateType.identifier)) {
      if (temp.toString() in settings.reservedKeywords) {
        tokens.push(createToken(temp.toString(), settings.reservedKeywords[temp]));
      } else {
        tokens.push(createToken(temp.toString(), token));
      }
    } else {
      tokens.push(createToken(temp.toString(), token));
    }
  }
  if (clearTemp) temp = "";
  startState(stateType.none);
}

export function skipNext() {
  skipNextChar = true;
}

export function isState(state: tokenizer.StateType) {
  return currentState.type == state;
}

export function setTemp(value: string) {
  debug(`temp updated from ${temp} to ${value}`);
  temp = value;
}

export function createToken(value: string, type: TokenType): Token {
  return { value, type };
}
export function debugLine() {
  if (debugMode) console.log("\n");
}
export function debug(...values: any[]) {
  if (debugMode) console.log("LEXER_DEBUG_SESSION: ".replace("\n", "\\n"), ...values);
}
export function skipChar() {
  debug(`current char (${currentChar}) skipped`);
  done = true;
}
