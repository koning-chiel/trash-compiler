"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logWithCSS = void 0;
var css = require("css");
var fs = require("fs");
function minifyCSS(cssString) {
    var parsedCSS = css.parse(cssString, { source: "string" });
    var minifiedCSS = css.stringify(parsedCSS, { compress: true });
    return minifiedCSS;
}
function logWithCSS(msg, file, tag) {
    if (file === void 0) { file = "log.css"; }
    if (tag === void 0) { tag = "console"; }
    console.log("%c" + msg, minifyCSS(fs.readFileSync("./css/" + file).toString()).slice(1 + tag.length, -1));
}
exports.logWithCSS = logWithCSS;
//# sourceMappingURL=css.js.map