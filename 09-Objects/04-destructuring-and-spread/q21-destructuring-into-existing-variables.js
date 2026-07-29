/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q21
   ============================================================= */

// ---- QUESTION ----
// Why do you need parentheses when destructuring into already declared variables?

// ---- EXPLANATION ----
// A statement that begins with "{" is parsed as a BLOCK, not as an object pattern,
// so "{ cityName } = addressRecord;" is a syntax error.
// Wrapping the whole assignment in parentheses forces expression position, and
// then the braces are read as a destructuring pattern.
// Common trap: this is a parse-time error, so a normal try/catch around the code
// cannot catch it - the file would simply refuse to run.

// ---- CODE ----
const addressRecord = { cityName: "Nagpur", pinCode: "440001" };

let cityName = "unknown";
let pinCode = "000000";
console.log("before:", cityName, pinCode);

// Parentheses make this an expression instead of a block.
({ cityName, pinCode } = addressRecord);
console.log("after :", cityName, pinCode);

// Renaming into an existing variable works the same way.
let postalCode = "";
({ pinCode: postalCode } = addressRecord);
console.log("postalCode:", postalCode);

// Without the parentheses it fails while parsing, shown here via new Function.
try {
  new Function('let cityName; { cityName } = { cityName: "x" };');
} catch (error) {
  console.log("caught:", error.name, "-", error.message);
}

// ---- OUTPUT ----
// before: unknown 000000
// after : Nagpur 440001
// postalCode: 440001
// caught: SyntaxError - Unexpected token '='

// ---- ANSWER ----
// Because a leading "{" starts a block; the parentheses put the assignment in
// expression position so the braces are treated as a pattern.
