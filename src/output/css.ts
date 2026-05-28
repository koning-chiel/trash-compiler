import * as css from "css";
import * as fs from "fs";

function minifyCSS(cssString: string) {
  const parsedCSS = css.parse(cssString, { source: "string" });
  const minifiedCSS = css.stringify(parsedCSS, { compress: true });
  return minifiedCSS;
}
export function logWithCSS(msg: string, file = "log.css", tag = "console") {
  console.log("%c" + msg, minifyCSS(fs.readFileSync("./css/" + file).toString()).slice(1 + tag.length, -1));
}
