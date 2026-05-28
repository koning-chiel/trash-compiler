export function isNumber(char: string) {
  return ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].includes(char);
}
export function isAlphabetical(char?: string) {
  if (char == undefined) return false;
  return /^[a-zA-Z]+$/.test(char);
}
export function tuple<T extends string[]>(...o: T) {
  return o;
}
