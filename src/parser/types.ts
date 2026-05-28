import { settings } from "../settings";
export type ValueBranch = BinaryExpressionNode | LogicalExpressionNode | LiteralNode;
export type ValidStatementNode =
  | VariableDeclarationNode
  | ExpressionStatementNode
  | FunctionDeclarationNode
  | IfStatementNode
  | CallExpressionNode
  | ReturnStatementNode;
export type Expression = ArrayExpressionNode | BinaryExpressionNode | LogicalExpressionNode | AssignmentExpressionNode;
export type LiteralNode =
  | StringLiteralNode
  | NumericLiteralNode
  | ArrayExpressionNode
  | IdentifierNode
  | UnaryExpressionNode
  | ObjectExpressionNode
  | CallExpressionNode;
export interface BinaryExpressionNode {
  readonly type: "BinaryExpression";
  operator: (typeof settings.binaryOperators)[number];
  left: ValueBranch;
  right: ValueBranch;
}
export interface ReturnStatementNode {
  readonly type: "ReturnStatement";
  argument: ValueBranch;
}
export interface LogicalExpressionNode {
  readonly type: "LogicalExpression";
  operator: (typeof settings.binaryOperators)[number];
  left: ValueBranch;
  right: ValueBranch;
}
export interface AssignmentExpressionNode {
  readonly type: "AssignmentExpression";
  operator: "=";
  left: IdentifierNode;
  right: ValueBranch;
}
export interface CallExpressionNode {
  readonly type: "CallExpression";
  callee: IdentifierNode | MemberExpressionNode;
  arguments: ValueBranch[];
}
export interface MemberExpressionNode {
  readonly type: "MemberExpression";
  object: IdentifierNode | MemberExpressionNode;
  property: IdentifierNode;
}
export type ObjectKeyNode = StringLiteralNode | IdentifierNode | NumericLiteralNode | UnaryExpressionNode;
export interface ObjectExpressionNode {
  readonly type: "ObjectExpression";
  properties: {
    type: "ObjectProperty";
    method: boolean;
    key: LiteralNode;
    value: LiteralNode;
    computed: boolean;
  }[];
}
export interface ArrayExpressionNode {
  readonly type: "ArrayExpression";
  elements: ValueBranch[];
}
export interface IfStatementNode {
  readonly type: "IfStatement";
  test: ValueBranch;
  consequent: BlockStatementNode;
  alternate?: BlockStatementNode;
}
export interface FunctionDeclarationNode {
  readonly type: "FunctionDeclaration";
  id: IdentifierNode;
  generator: boolean;
  async: boolean;
  params: IdentifierNode[];
  body: BlockStatementNode;
  directives: [];
}
export interface BlockStatementNode {
  readonly type: "BlockStatement";
  body: ValidStatementNode[];
}
export interface VariableDeclarationNode {
  readonly type: "VariableDeclaration";
  kind: string;
  declarations: VariableDeclaratorNode[];
}
export interface VariableDeclaratorNode {
  readonly type: "VariableDeclarator";
  id: IdentifierNode;
  init: ValueBranch;
}
export interface IdentifierNode {
  readonly type: "Identifier";
  name: string;
}
export interface ExpressionStatementNode {
  readonly type: "ExpressionStatement";
  expression: Expression;
}
export interface NumericLiteralNode {
  readonly type: "NumericLiteral";
  value: number;
}
export interface UnaryExpressionNode {
  readonly type: "UnaryExpression";
  operator: "-" | "typeof";
  prefix: boolean;
  argument: ValueBranch;
}
export interface StringLiteralNode {
  readonly type: "StringLiteral";
  value: string;
}
export interface Ast {
  type: "File";
  errors: [];
  program: {
    readonly type: "Program";
    sourceType: "module";
    body: ValidStatementNode[];
  };
  comments: {
    readonly type: "CommentLine" | "CommentBlock";
    value: string;
  }[];
}
