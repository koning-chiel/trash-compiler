"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.err = exports.eatToken = exports.next = exports.current = exports.debug = exports.debugLine = exports.createIdentifier = exports.parser = void 0;
var types_1 = require("../types");
var parseValidStatements_1 = require("./parseValidStatements");
var debugMode = true;
var cursor = 0;
var tokens;
function parser(_tokens) {
    var _a;
    var ast = {
        type: "File",
        errors: [],
        program: {
            type: "Program",
            sourceType: "module",
            body: []
        },
        comments: []
    };
    _tokens.forEach(function (token) {
        if (token.type == types_1.TokenType.Comment) {
            ast.comments.push({
                type: "CommentLine",
                value: token.value
            });
        }
        if (token.type == types_1.TokenType.BlockComment) {
            ast.comments.push({
                type: "CommentBlock",
                value: token.value
            });
        }
    });
    cursor = 0;
    tokens = _tokens.filter(function (token) { return token.type != types_1.TokenType.NewLine && token.type != types_1.TokenType.Comment && token.type != types_1.TokenType.BlockComment; });
    debug("parsing:", tokens);
    (_a = ast.program.body).push.apply(_a, (0, parseValidStatements_1.parseValidStatements)(types_1.TokenType.EOF));
    return ast;
}
exports.parser = parser;
function createIdentifier(name) {
    name = "ss_local_".concat(name);
    return {
        type: "Identifier",
        name: name
    };
}
exports.createIdentifier = createIdentifier;
function debugLine() {
    if (debugMode)
        console.log("\n");
}
exports.debugLine = debugLine;
function debug() {
    var values = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        values[_i] = arguments[_i];
    }
    if (debugMode)
        console.log.apply(console, __spreadArray(["PARSER_DEBUG_SESSION: ".replace("\n", "\\n")], values, false));
}
exports.debug = debug;
function current() {
    return tokens[cursor];
}
exports.current = current;
function next(add) {
    if (add === void 0) { add = 1; }
    return tokens[cursor + add];
}
exports.next = next;
function eatToken(tokenType) {
    if (tokenType == current().type) {
        cursor++;
    }
    else
        err("000: Unexpected value ".concat(types_1.TokenType[current().type], ", expected ").concat(types_1.TokenType[tokenType]), "eatToken", "syntax");
}
exports.eatToken = eatToken;
function err(msg, msg2, type) {
    throw new Error("[".concat(type, " error at token ").concat(cursor, "]\n(").concat(msg2, ")\n\n").concat(msg));
}
exports.err = err;
//# sourceMappingURL=parser.js.map