/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q11
   ============================================================= */

// ---- QUESTION ----
// Can a SyntaxError ever be caught at runtime, and what does eval do with
// source text that does not parse?

// ---- EXPLANATION ----
// A SyntaxError in your own file is thrown while the file is being parsed, so
// no try/catch inside that file can ever run - the file never starts.
// eval and new Function are different: they parse text while the program is
// already running, so a bad string throws a catchable SyntaxError.
// That is the only everyday way to catch a SyntaxError from source code.
// eval is still a bad idea in real code - it is slow and a security hole.

// ---- CODE ----
const brokenSource = "function (";

try {
  eval(brokenSource);
} catch (error) {
  console.log("eval name       :", error.name);
  console.log("eval constructor:", error.constructor.name);
}

try {
  const buildAdder = new Function("left", "right", "return left +* right;");
  console.log("never reached:", buildAdder(1, 2));
} catch (error) {
  console.log("new Function name:", error.name);
}

const workingSource = "1 + 2";
console.log("valid eval result:", eval(workingSource));

// ---- OUTPUT ----
// eval name       : SyntaxError
// eval constructor: SyntaxError
// new Function name: SyntaxError
// valid eval result: 3

// ---- ANSWER ----
// A SyntaxError in your own file kills it before any code runs, but eval and
// new Function parse at runtime so their SyntaxErrors are catchable.
