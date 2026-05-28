"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tuple = exports.isAlphabetical = exports.isNumber = void 0;
function isNumber(char) {
    return ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].includes(char);
}
exports.isNumber = isNumber;
function isAlphabetical(char) {
    if (char == undefined)
        return false;
    return /^[a-zA-Z]+$/.test(char);
}
exports.isAlphabetical = isAlphabetical;
function tuple() {
    var o = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        o[_i] = arguments[_i];
    }
    return o;
}
exports.tuple = tuple;
//# sourceMappingURL=utils.js.map