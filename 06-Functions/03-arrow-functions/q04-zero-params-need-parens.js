/* =============================================================
   06-Functions / 03-arrow-functions / Q04
   ============================================================= */

// ---- QUESTION ----
// Why must an arrow function with zero parameters be written with empty parentheses?

// ---- EXPLANATION ----
// For zero parameters, `() => body` must be written, the empty parens can't be skipped.
// This is because the parser needs to know where the parameter list ends before `=>` appears.
// Writing `=> body` alone gives a JavaScript SyntaxError, the file won't even run.
// Common bug: a student thinks "there are no params so I'll write nothing" --
// but `()` acts as a mandatory placeholder.

// ---- CODE ----
const getAppName = () => "Course Tracker";
const getRandomFixed = () => 7;

console.log("app name:", getAppName());
console.log("fixed number:", getRandomFixed());

// eval is used only to safely demonstrate this SyntaxError
try {
  eval("const brokenArrow = => 5;");
} catch (err) {
  console.log("missing parens error type:", err.name);
}

// ---- OUTPUT ----
// app name: Course Tracker
// fixed number: 7
// missing parens error type: SyntaxError

// ---- ANSWER ----
// Even with no parameters, `()` must be written: `() => value`.
// Without it, the parser can't understand and throws a SyntaxError.
