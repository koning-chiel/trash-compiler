"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var lodash_1 = require("lodash");
var fs = require("fs");
var lexer_1 = require("./lexer/lexer");
var types_1 = require("./types");
var parser_1 = require("./parser/parser");
var css_1 = require("./output/css");
var generator_1 = require("@babel/generator");
var table_1 = require("./output/table");
(0, css_1.logWithCSS)("compiled main.js loaded", "success.css");
var lib, src, jsConstants;
try {
    lib = fs.readFileSync("./sssl.ss");
}
catch (err) {
    (0, css_1.logWithCSS)(err.toString(), "error.css");
}
try {
    jsConstants = fs.readFileSync("./sscl.js");
}
catch (err) {
    (0, css_1.logWithCSS)(err.toString(), "error.css");
}
try {
    src = fs.readFileSync("./main.ss");
}
catch (err) {
    (0, css_1.logWithCSS)(err.toString(), "error.css");
}
var val = lib.toString() + "\n" + src.toString();
var tokens = (0, lexer_1.lexer)(val);
var debugTokens = (0, lodash_1.cloneDeep)(tokens);
debugTokens.forEach(function (token) {
    token.type = types_1.TokenType[token.type];
});
try {
    fs.writeFileSync("./tokens.txt", (0, table_1.getTable)(debugTokens));
}
catch (err) {
    (0, css_1.logWithCSS)(err.toString(), "error.css");
}
(0, css_1.logWithCSS)("Lexed source code to ./tokens.txt", "warning.css");
var ast = (0, parser_1.parser)(tokens);
try {
    fs.writeFileSync("./ast.json", JSON.stringify(ast));
    (0, css_1.logWithCSS)("Written AST to ./ast.json");
}
catch (err) {
    (0, css_1.logWithCSS)(err.toString(), "error.css");
}
var compiledCode = jsConstants + "\n" + (0, generator_1.default)(ast).code;
try {
    fs.writeFileSync("./out.js", compiledCode);
}
catch (err) {
    (0, css_1.logWithCSS)(err.toString(), "error.css");
}
(0, css_1.logWithCSS)("Successfully written compiled superscript to: ./out.js", "success.css");
//# sourceMappingURL=main.js.map