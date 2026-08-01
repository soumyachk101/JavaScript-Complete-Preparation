/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q13
   ============================================================= */

// ---- QUESTION ----
// What is EvalError for, and will you ever see a modern engine throw one?

// ---- EXPLANATION ----
// EvalError is a leftover from older versions of the language, when calling
// eval in unusual ways was an error of its own.
// The current specification no longer throws it anywhere. The constructor is
// kept only so that old code that references it still loads.
// You can still construct one by hand, and it behaves like any other error, but
// there is no reason to: use TypeError or a custom error class instead.
// Bad eval source gives you a SyntaxError, never an EvalError.

// ---- CODE ----
console.log("EvalError still defined:", typeof EvalError);
console.log("inherits from Error    :", Object.getPrototypeOf(EvalError) === Error);

const handMadeEvalError = new EvalError("constructed by hand, not by the engine");
console.log("name       :", handMadeEvalError.name);
console.log("message    :", handMadeEvalError.message);
console.log("instanceof Error:", handMadeEvalError instanceof Error);

try {
  eval("const = 5");
} catch (error) {
  console.log("bad eval source gives:", error.name);
  console.log("is it an EvalError?  :", error instanceof EvalError);
}

// ---- OUTPUT ----
// EvalError still defined: function
// inherits from Error    : true
// name       : EvalError
// message    : constructed by hand, not by the engine
// instanceof Error: true
// bad eval source gives: SyntaxError
// is it an EvalError?  : false

// ---- ANSWER ----
// EvalError is a legacy type that modern engines never throw; the constructor
// survives for compatibility, and bad eval source produces a SyntaxError.
