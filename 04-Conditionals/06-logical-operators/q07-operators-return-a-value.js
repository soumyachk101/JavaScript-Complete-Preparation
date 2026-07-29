/* =============================================================
   04-Conditionals / 06-logical-operators / Q07
   ============================================================= */

// ---- QUESTION ----
// Do `&&` and `||` always return `true` or `false`? Show what value each
// operator actually hands back.

// ---- EXPLANATION ----
// In JS, && and || don't produce a boolean, they return an operand's value.
// && : if the left side is falsy, its value is returned; otherwise the right side's value.
// || : if the left side is truthy, its value is returned; otherwise the right side's value.
// So checking with typeof, you might get a string, number, null - any type at all.

// ---- CODE ----
console.log("'hello' && 'world' =", "hello" && "world");
console.log("0 && 'world'       =", 0 && "world");
console.log("null && 'world'    =", null && "world");

console.log("'' || 'fallback'    =", "" || "fallback");
console.log("'set' || 'fallback' =", "set" || "fallback");
console.log("0 || 42             =", 0 || 42);

const andResult = "hello" && "world";
const orResult = 0 || 42;
console.log("typeof andResult =", typeof andResult);
console.log("typeof orResult  =", typeof orResult);

// Convert to a boolean yourself if needed
console.log("Boolean(0 && 'world') =", Boolean(0 && "world"));

// ---- OUTPUT ----
// 'hello' && 'world' = world
// 0 && 'world'       = 0
// null && 'world'    = null
// '' || 'fallback'    = fallback
// 'set' || 'fallback' = set
// 0 || 42             = 42
// typeof andResult = string
// typeof orResult  = number
// Boolean(0 && 'world') = false

// ---- ANSWER ----
// && and || don't give a boolean, they return an operand's value.
// Use Boolean(...) or !! to force a real boolean when needed.
