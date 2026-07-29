/* =============================================================
   06-Functions / 01-function-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// What is an IIFE and why do we wrap the function in parentheses?

// ---- EXPLANATION ----
// IIFE means Immediately Invoked Function Expression - it runs as soon as it's written.
// Wrapping it in parentheses makes JavaScript treat it as an expression instead of a declaration,
// and then it can be called immediately with `()`.
// Benefit: variables inside don't leak into the global scope.
// Bug: without the parentheses, the line starts with `function` -> SyntaxError.

// ---- CODE ----
(function () {
  const secretToken = "abc-123";
  console.log("inside the IIFE ->", secretToken);
})();

const configuredSettings = (function () {
  const environmentName = "production";
  return { environmentName: environmentName, isDebugOn: false };
})();

console.log("IIFE returned ->", configuredSettings);

try {
  console.log(secretToken);
} catch (caughtError) {
  console.log("access from outside ->", caughtError.message);
}

// ---- OUTPUT ----
// inside the IIFE -> abc-123
// IIFE returned -> { environmentName: 'production', isDebugOn: false }
// access from outside -> secretToken is not defined

// ---- ANSWER ----
// An IIFE runs immediately and creates its own private scope, so variables don't leak.
