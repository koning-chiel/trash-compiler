import { TokenType } from "./types";

export const settings: {
  binaryOperators: string[];
  logicalOperators: string[];
  parseSecondOperators: string[];
  maxRepetition: number;
  reservedKeywords: { [key in string]: TokenType };
} = {
  binaryOperators: ["+", "-", "*", "/", "$", "^", "√", "root"],
  logicalOperators: ["||", "&&"],
  parseSecondOperators: ["√", "sqrt", "^"],
  maxRepetition: 100,
  reservedKeywords: {
    if: TokenType.IdentifierIf,
    else: TokenType.IdentifierElse,
    const: TokenType.IdentifierConstant,
    export: TokenType.IdentifierExport,
    import: TokenType.IdentifierImport,
    return: TokenType.IdentifierReturn
  }
};
