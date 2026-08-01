/* =============================================================
   12-ES6-Features / 04-destructuring / Q17
   ============================================================= */

// ---- QUESTION ----
// Why does assigning to existing variables with object destructuring need
// wrapping parentheses, when array destructuring into existing variables does
// not?

// ---- EXPLANATION ----
// A statement that starts with { is parsed as a block statement, not an
// expression, because that is what { normally means at the start of a
// statement (think of an if body or a bare block).
// Wrapping the whole assignment in parentheses forces the parser to treat what
// follows as an expression instead, so ({ x, y } = obj); is read as a
// destructuring assignment rather than a block containing labels.
// Array patterns do not have this problem because a statement can never start
// with [ meaning "start of a block" - [ only ever starts an expression, so
// [x, y] = obj; parses as destructuring with no parentheses needed.
// The trap is writing { x, y } = obj; with no let/const and no parentheses -
// it either throws a syntax error or, worse, silently does something else if
// x: and y happen to look like valid labels.

// ---- CODE ----
let latitudeValue;
let longitudeValue;
const coordinatePair = { latitudeValue: 22.57, longitudeValue: 88.36 };

// destructuring into existing variables with a fresh declaration needs no
// parentheses, because let/const already makes it clear this is a statement
let { latitudeValue: freshLatitude } = coordinatePair;
console.log("fresh declaration:", freshLatitude);

// reassigning EXISTING variables requires wrapping parens
({ latitudeValue, longitudeValue } = coordinatePair);
console.log("existing variables reassigned:", latitudeValue, longitudeValue);

// array destructuring into existing variables needs no parens at all
let firstScore;
let secondScore;
[firstScore, secondScore] = [90, 85];
console.log("array into existing variables:", firstScore, secondScore);

// proof of the syntax trap: the bare form throws, so it is wrapped in eval
// inside try/catch purely to demonstrate the failure without crashing the file
try {
  eval("let plainA, plainB; { plainA, plainB } = { plainA: 1, plainB: 2 };");
} catch (error) {
  console.log("bare object destructuring error:", error.constructor.name);
}

// ---- OUTPUT ----
// fresh declaration: 22.57
// existing variables reassigned: 22.57 88.36
// array into existing variables: 90 85
// bare object destructuring error: SyntaxError

// ---- ANSWER ----
// Wrap an object destructuring assignment to existing variables in parentheses
// - ({ x, y } = obj); - because a leading { is otherwise parsed as a block
// statement; array patterns never have this ambiguity since a statement can
// never open with [.
