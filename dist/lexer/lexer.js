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
exports.skipChar = exports.debug = exports.debugLine = exports.createToken = exports.setTemp = exports.isState = exports.skipNext = exports.endState = exports.lexer = exports.temp = exports.currentChar = exports.nextChar = exports.currentState = void 0;
var settings_1 = require("../settings");
var utils_1 = require("../utils");
var types_1 = require("../types");
var tokenizer = require("./types");
var comments_1 = require("./comments");
var tokenizeSingleChar_1 = require("./tokenizeSingleChar");
var debugMode = false;
var stateType = tokenizer.StateType;
var endScriptChar = "\x1f";
var tokens;
var skipNextChar = false;
var done = false;
function lexer(sourceCode) {
    exports.temp = "";
    tokens = [createToken("\n", types_1.TokenType.NewLine)];
    exports.currentState = { type: stateType.none };
    var src = (sourceCode.replace(endScriptChar, "") + endScriptChar).split("");
    src.forEach(function (char, index) {
        done = false;
        exports.currentChar = char;
        debugLine();
        debug("lexing char: (".concat(char, "), at index ").concat(index, ", in state ").concat(stateType[exports.currentState.type]));
        exports.nextChar = src[index + 1];
        var strings = [
            { char: '"', name: stateType.string },
            { char: "`", name: stateType.templateString },
            { char: "'", name: stateType.characterString }
        ];
        if (skipNextChar) {
            debug("current char skipped, because last char requested");
            skipChar();
        }
        skipNextChar = false;
        var stringType = { name: stateType.none, char: "null" };
        if (char == endScriptChar) {
            debug("endScriptChar reached, terminating process");
            if (isState(stateType.identifier)) {
                endState(types_1.TokenType.Identifier);
            }
            if (isState(stateType.number)) {
                exports.temp = exports.temp.replace(" ", "");
                endState(types_1.TokenType.NumericLiteral);
            }
            if (isState(stateType.string)) {
                endState(types_1.TokenType.String);
            }
            tokens.push(createToken("EOF", types_1.TokenType.EOF));
            skipChar();
        }
        if (done)
            return;
        (0, comments_1.handleComments)();
        if (done)
            return;
        strings.forEach(function (stringObj) {
            if (char == stringObj.char) {
                debug("string detected:", stringObj);
                stringType = stringObj;
            }
        });
        if (stringType.name !== stateType.none) {
            if (isState(stringType.name)) {
                if (char == stringType.char) {
                    endState(types_1.TokenType.String);
                }
                else {
                    debug("tokenizing stringable char, adding to temp");
                    exports.temp += char;
                }
                skipChar();
            }
            else if (char == stringType.char) {
                if (isState(stateType.identifier)) {
                    endState(types_1.TokenType.Identifier);
                }
                else if (isState(stateType.number)) {
                    exports.temp = exports.temp.replace(" ", "");
                    endState(types_1.TokenType.NumericLiteral);
                }
                startState(stringType.name);
                skipChar();
            }
        }
        if (done)
            return;
        if (!(0, utils_1.isAlphabetical)(char) && isState(stateType.identifier)) {
            debug("not-valid identifier char detected, ending state identifier");
            endState(types_1.TokenType.Identifier);
        }
        if (done)
            return;
        if ((0, utils_1.isNumber)(char)) {
            debug("number char detected, added to temp");
            exports.temp += char;
            if (!isState(stateType.number) && !isState(stateType.string)) {
                startState(stateType.number);
            }
            else {
                skipChar();
            }
        }
        else if (isState(stateType.number)) {
            debug("not-valid number char detected, ending state number");
            exports.temp = exports.temp.replace(" ", "");
            endState(types_1.TokenType.NumericLiteral);
        }
        if (done)
            return;
        if ((0, utils_1.isAlphabetical)(char)) {
            if (!isState(stateType.identifier) && !isState(stateType.string)) {
                debug("alphabetical char detected, starting state identifier");
                startState(stateType.identifier);
            }
            debug("alphabetical char detected, added to temp");
            exports.temp += char;
            skipChar();
        }
        if (done)
            return;
        if (isState(stateType.none)) {
            switch (char) {
                case "=":
                    if (exports.nextChar == "=") {
                        startState(stateType.equalTo);
                        skipChar();
                    }
                    break;
                case "!":
                    if (exports.nextChar == "=") {
                        startState(stateType.notEqualTo);
                        skipChar();
                    }
                    break;
                case "&":
                    if (exports.nextChar == "&") {
                        startState(stateType.booleanAnd);
                        skipChar();
                    }
                    break;
                case "|":
                    if (exports.nextChar == "|") {
                        startState(stateType.booleanOr);
                        skipChar();
                    }
                    break;
                case "<":
                    if (exports.nextChar == "=") {
                        startState(stateType.lessThanOrEqualTo);
                        skipChar();
                    }
                    break;
                case ">":
                    if (exports.nextChar == "=") {
                        startState(stateType.higherThanOrEqualTo);
                        skipChar();
                    }
                    break;
                case "/":
                    if (exports.nextChar == "*") {
                        startState(stateType.blockComment);
                        skipNext();
                        skipChar();
                    }
                    else if (exports.nextChar == "/") {
                        startState(stateType.comment);
                        skipNext();
                        skipChar();
                    }
                    break;
                default:
                    debug("no valid 2-char expression found");
                    break;
            }
            if (done)
                return;
            if (settings_1.settings.binaryOperators.includes(char)) {
                debug("binary operator detected");
                tokens.push(createToken(char, types_1.TokenType.BinaryOperator));
            }
            else if (settings_1.settings.logicalOperators.includes(char)) {
                debug("logical operator detected");
                tokens.push(createToken(char, types_1.TokenType.LogicalOperator));
            }
            else if ((0, tokenizeSingleChar_1.tokenizeSingleChar)(char) != null) {
                debug("single character detected");
                tokens.push((0, tokenizeSingleChar_1.tokenizeSingleChar)(char));
            }
        }
        else {
            // stateType !== none
            switch (exports.currentState.type) {
                case stateType.equalTo:
                    exports.temp = "==";
                    endState(types_1.TokenType.BinaryOperator);
                    break;
                case stateType.notEqualTo:
                    exports.temp = "!=";
                    endState(types_1.TokenType.BinaryOperator);
                    break;
                case stateType.booleanAnd:
                    exports.temp = "&&";
                    endState(types_1.TokenType.LogicalOperator);
                    break;
                case stateType.booleanOr:
                    exports.temp = "||";
                    endState(types_1.TokenType.LogicalOperator);
                    break;
                case stateType.lessThanOrEqualTo:
                    exports.temp = "<=";
                    endState(types_1.TokenType.BinaryOperator);
                    break;
                case stateType.higherThanOrEqualTo:
                    exports.temp = ">=";
                    endState(types_1.TokenType.BinaryOperator);
                    break;
                default:
                    break;
            }
        }
    });
    return tokens;
}
exports.lexer = lexer;
function startState(state) {
    debug("starting state: ".concat(stateType[state]));
    exports.currentState.type = state;
}
function endState(token, clearTemp) {
    if (clearTemp === void 0) { clearTemp = true; }
    if (token != undefined) {
        debug("ending state: ".concat(stateType[exports.currentState.type], ", with token:"), token);
        if (isState(stateType.identifier)) {
            if (exports.temp.toString() in settings_1.settings.reservedKeywords) {
                tokens.push(createToken(exports.temp.toString(), settings_1.settings.reservedKeywords[exports.temp]));
            }
            else {
                tokens.push(createToken(exports.temp.toString(), token));
            }
        }
        else {
            tokens.push(createToken(exports.temp.toString(), token));
        }
    }
    if (clearTemp)
        exports.temp = "";
    startState(stateType.none);
}
exports.endState = endState;
function skipNext() {
    skipNextChar = true;
}
exports.skipNext = skipNext;
function isState(state) {
    return exports.currentState.type == state;
}
exports.isState = isState;
function setTemp(value) {
    debug("temp updated from ".concat(exports.temp, " to ").concat(value));
    exports.temp = value;
}
exports.setTemp = setTemp;
function createToken(value, type) {
    return { value: value, type: type };
}
exports.createToken = createToken;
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
        console.log.apply(console, __spreadArray(["LEXER_DEBUG_SESSION: ".replace("\n", "\\n")], values, false));
}
exports.debug = debug;
function skipChar() {
    debug("current char (".concat(exports.currentChar, ") skipped"));
    done = true;
}
exports.skipChar = skipChar;
//# sourceMappingURL=lexer.js.map