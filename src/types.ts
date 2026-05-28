export enum TokenType {
  // Literal Types
  NumericLiteral,
  String,
  Identifier,
  // Reserved keywords
  IdentifierIf,
  IdentifierElse,
  IdentifierConstant,
  IdentifierExport,
  IdentifierImport,
  IdentifierType,
  IdentifierReturn,
  // Grouping * Operators
  BinaryOperator,
  LogicalOperator,
  Equals, // =
  OpenAngleBracket, // <
  CloseAngleBracket, // >
  OpenParen, // (
  CloseParen, // )
  OpenBracket, // [
  CloseBracket, // ]
  OpenBrace, // {
  CloseBrace, // }
  Colon, // :
  Comma, // ,
  Dot, // .
  Underscore, //_
  Caret, // ^
  Backslash, // \
  // Boolean Operators
  EqualTo,
  NotEqualTo,
  And,
  Not,
  // Misc
  EOF,
  NewLine,
  Comment,
  BlockComment
}

export interface Token {
  value: string;
  type: TokenType;
}
