import { TokenType } from "../types";
import { currentChar, debug, endState, isState, nextChar, setTemp, skipChar, skipNext, temp } from "./lexer";
import { StateType } from "./types";

function handleComment() {
  if (currentChar == "\n") {
    debug("ending state comment, because last char of line was reached");
    endState(TokenType.Comment);
  } else {
    setTemp(temp + currentChar);
    debug("char skipped, because current state is a comment");
    skipChar();
  }
}

function handleBlockComment() {
  if (currentChar == "*" && nextChar == "/") {
    debug("ending state blockcomment, because newline char was reached");
    skipNext();
    endState(TokenType.BlockComment);
  } else {
    setTemp(temp + currentChar);
  }
}

export function handleComments() {
  if (isState(StateType.comment)) {
    handleComment();
  }
  if (isState(StateType.blockComment)) {
    debug("char skipped, because current state is a blockcomment");
    skipChar();
    handleBlockComment();
  }
}
