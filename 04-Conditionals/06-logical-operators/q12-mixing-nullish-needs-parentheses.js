/* =============================================================
   04-Conditionals / 06-logical-operators / Q12
   ============================================================= */

// ---- QUESTION ----
// What happens when you write `??` directly next to `||` or `&&` without
// parentheses, and how do you write it correctly?

// ---- EXPLANATION ----
// JS has this rule: `??` can't be combined directly with `||` or `&&`.
// There's no default precedence between them, so the engine stops with a SyntaxError.
// This error happens at parse-time, so a normal try/catch can't catch it -
// below, it's run inside a string with eval() to demonstrate it.
// The right approach: use parentheses to show which one runs first.

// ---- CODE ----
try {
  eval('const mixedValue = null ?? "fallback" || "other";');
  console.log("eval ran - this line isn't expected");
} catch (error) {
  console.log("error name =", error.name);
  console.log("meaning: ?? and || can't be combined directly");
}

// Correct version 1: ?? first
const firstWay = (null ?? "fallback") || "other";
console.log("(null ?? 'fallback') || 'other' =", firstWay);

// Correct version 2: || first
const secondWay = null ?? ("" || "other");
console.log("null ?? ('' || 'other')         =", secondWay);

console.log("changing the parentheses changed the result ->", firstWay !== secondWay);

// ---- OUTPUT ----
// error name = SyntaxError
// meaning: ?? and || can't be combined directly
// (null ?? 'fallback') || 'other' = fallback
// null ?? ('' || 'other')         = other
// changing the parentheses changed the result -> true

// ---- ANSWER ----
// Writing ?? next to || or && without parentheses causes a SyntaxError.
// Use parentheses to say which one runs first.
