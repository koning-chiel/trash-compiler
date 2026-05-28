import * as Parse from "../parser/types";

export function validator(ast: Parse.Ast) {
  ast.program.body.forEach((statement) => {});
  return ast;
}
