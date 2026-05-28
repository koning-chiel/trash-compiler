import { cloneDeep } from "lodash";
import * as fs from "fs";
import { lexer } from "./lexer/lexer";
import { TokenType } from "./types";
import { parser } from "./parser/parser";
import { logWithCSS } from "./output/css";
import { Node } from "@babel/core";
import generate from "@babel/generator";
import { getTable } from "./output/table";

logWithCSS("compiled main.js loaded", "success.css");
let lib, src, jsConstants: Buffer;
try {
  lib = fs.readFileSync("./sssl.ss");
} catch (err) {
  logWithCSS(err.toString(), "error.css");
}
try {
  jsConstants = fs.readFileSync("./sscl.js");
} catch (err) {
  logWithCSS(err.toString(), "error.css");
}
try {
  src = fs.readFileSync("./main.ss");
} catch (err) {
  logWithCSS(err.toString(), "error.css");
}
let val = lib.toString() + "\n" + src.toString();

const tokens = lexer(val);
let debugTokens: { value: string; type: TokenType | string }[] = cloneDeep(tokens);
debugTokens.forEach((token) => {
  token.type = TokenType[token.type as TokenType];
});
try {
  fs.writeFileSync("./tokens.txt", getTable(debugTokens));
} catch (err) {
  logWithCSS(err.toString(), "error.css");
}
logWithCSS("Lexed source code to ./tokens.txt", "warning.css");

const ast = parser(tokens);
try {
  fs.writeFileSync("./ast.json", JSON.stringify(ast));
  logWithCSS("Written AST to ./ast.json");
} catch (err) {
  logWithCSS(err.toString(), "error.css");
}
const compiledCode = jsConstants + "\n" + generate(ast as unknown as Node).code;
try {
  fs.writeFileSync("./out.js", compiledCode);
} catch (err) {
  logWithCSS(err.toString(), "error.css");
}
logWithCSS(`Successfully written compiled superscript to: ./out.js`, "success.css");
