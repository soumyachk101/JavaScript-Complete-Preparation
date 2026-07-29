/* =============================================================
   14-Error-Handling / 01-error-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a syntax error and a runtime error?

// ---- EXPLANATION ----
// A syntax error is found while the code is being parsed, before a single line
// runs, so a try/catch in the same file cannot rescue it - the file never
// starts. A runtime error happens while valid code is executing and can be
// caught. To show a syntax error safely we hand the bad source to eval, which
// parses it later, at runtime. The trap is expecting try/catch to protect you
// from a typo in your own file; it cannot.

// ---- CODE ----
const brokenSource = "const missingValue = ;";

try {
  eval(brokenSource);
} catch (parseError) {
  console.log("syntax error name   :", parseError.name);
  console.log("caught only because eval parsed it at runtime");
}

try {
  const numbers = null;
  console.log(numbers.length);
} catch (runtimeError) {
  console.log("runtime error name  :", runtimeError.name);
  console.log("runtime errors are catchable in the normal way");
}

// ---- OUTPUT ----
// syntax error name   : SyntaxError
// caught only because eval parsed it at runtime
// runtime error name  : TypeError
// runtime errors are catchable in the normal way

// ---- ANSWER ----
// Syntax errors are found at parse time and stop the file from running at all;
// runtime errors happen during execution and can be caught with try/catch.
