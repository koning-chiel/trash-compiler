"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleComments = void 0;
var types_1 = require("../types");
var lexer_1 = require("./lexer");
var types_2 = require("./types");
function handleComment() {
    if (lexer_1.currentChar == "\n") {
        (0, lexer_1.debug)("ending state comment, because last char of line was reached");
        (0, lexer_1.endState)(types_1.TokenType.Comment);
    }
    else {
        (0, lexer_1.setTemp)(lexer_1.temp + lexer_1.currentChar);
        (0, lexer_1.debug)("char skipped, because current state is a comment");
        (0, lexer_1.skipChar)();
    }
}
function handleBlockComment() {
    if (lexer_1.currentChar == "*" && lexer_1.nextChar == "/") {
        (0, lexer_1.debug)("ending state blockcomment, because newline char was reached");
        (0, lexer_1.skipNext)();
        (0, lexer_1.endState)(types_1.TokenType.BlockComment);
    }
    else {
        (0, lexer_1.setTemp)(lexer_1.temp + lexer_1.currentChar);
    }
}
function handleComments() {
    if ((0, lexer_1.isState)(types_2.StateType.comment)) {
        handleComment();
    }
    if ((0, lexer_1.isState)(types_2.StateType.blockComment)) {
        (0, lexer_1.debug)("char skipped, because current state is a blockcomment");
        (0, lexer_1.skipChar)();
        handleBlockComment();
    }
}
exports.handleComments = handleComments;
//# sourceMappingURL=comments.js.map