"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTable = void 0;
var node_console_1 = require("node:console");
var node_stream_1 = require("node:stream");
var ts = new node_stream_1.Transform({
    transform: function (chunk, _enc, cb) {
        cb(null, chunk);
    }
});
var logger = new node_console_1.Console({ stdout: ts });
function getTable(data) {
    logger.table(data);
    return (ts.read() || "").toString();
}
exports.getTable = getTable;
var str = getTable({ foo: "bar" });
console.log(str.length); // 105
console.log(str);
//# sourceMappingURL=table.js.map