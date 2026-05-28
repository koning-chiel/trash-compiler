"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StateType = void 0;
var StateType;
(function (StateType) {
    StateType[StateType["none"] = 0] = "none";
    StateType[StateType["string"] = 1] = "string";
    StateType[StateType["templateString"] = 2] = "templateString";
    StateType[StateType["characterString"] = 3] = "characterString";
    StateType[StateType["identifier"] = 4] = "identifier";
    StateType[StateType["number"] = 5] = "number";
    StateType[StateType["equalTo"] = 6] = "equalTo";
    StateType[StateType["notEqualTo"] = 7] = "notEqualTo";
    StateType[StateType["booleanAnd"] = 8] = "booleanAnd";
    StateType[StateType["booleanOr"] = 9] = "booleanOr";
    StateType[StateType["booleanNot"] = 10] = "booleanNot";
    StateType[StateType["lessThanOrEqualTo"] = 11] = "lessThanOrEqualTo";
    StateType[StateType["higherThanOrEqualTo"] = 12] = "higherThanOrEqualTo";
    StateType[StateType["comment"] = 13] = "comment";
    StateType[StateType["blockComment"] = 14] = "blockComment";
})(StateType || (exports.StateType = StateType = {}));
//# sourceMappingURL=types.js.map