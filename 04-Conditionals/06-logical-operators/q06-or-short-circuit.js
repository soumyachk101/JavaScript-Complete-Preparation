/* =============================================================
   04-Conditionals / 06-logical-operators / Q06
   ============================================================= */

// ---- QUESTION ----
// What does it mean that `||` short circuits, and how can you prove that the
// right hand side is skipped when the left hand side is truthy?

// ---- EXPLANATION ----
// || looks at the left side first. If it's truthy, the answer is settled, the right side is skipped.
// Only if the left side is falsy does the right side get evaluated.
// This rule is useful when the right side does something expensive or slow.
// Proof, again: check whether the right side's function logs anything or not.

// ---- CODE ----
function loadFromServer(cacheKey) {
  console.log("  loadFromServer() is running for", cacheKey);
  return "server-value";
}

let cachedValue = "cached-value";
console.log("cachedValue =", cachedValue);
console.log("result =", cachedValue || loadFromServer("profile"));
console.log("the server call didn't happen because the left side was truthy");

cachedValue = "";
console.log("cachedValue is an empty string");
console.log("result =", cachedValue || loadFromServer("profile"));

// ---- OUTPUT ----
// cachedValue = cached-value
// result = cached-value
// the server call didn't happen because the left side was truthy
// cachedValue is an empty string
//   loadFromServer() is running for profile
// result = server-value

// ---- ANSWER ----
// If ||'s left side is truthy, the right side doesn't run, and the left side's value is returned.
