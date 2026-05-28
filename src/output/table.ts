import { Console } from "node:console";
import { Transform } from "node:stream";

const ts = new Transform({
  transform(chunk, _enc, cb) {
    cb(null, chunk);
  }
});
const logger = new Console({ stdout: ts });

export function getTable(data: any): string {
  logger.table(data);
  return (ts.read() || "").toString();
}

const str = getTable({ foo: "bar" });
console.log(str.length); // 105
console.log(str);
