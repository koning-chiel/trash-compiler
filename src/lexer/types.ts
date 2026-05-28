export enum StateType {
  none,
  string,
  templateString,
  characterString,
  identifier,
  number,
  equalTo,
  notEqualTo,
  booleanAnd,
  booleanOr,
  booleanNot,
  lessThanOrEqualTo,
  higherThanOrEqualTo,
  comment,
  blockComment
}
export interface State {
  type: StateType;
}
