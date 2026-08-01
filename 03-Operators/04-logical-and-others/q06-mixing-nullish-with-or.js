/* =============================================================
   03-Operators / 04-logical-and-others / Q06
   ============================================================= */

// ---- QUESTION ----
// Why is "a ?? b || c" a SyntaxError?

// ---- EXPLANATION ----
// ?? has the same precedence level as || and &&, and the language deliberately
// FORBIDS mixing them without parentheses.
// The reason is that the two groupings mean genuinely different things and
// readers would guess wrong, so the committee made the ambiguous form illegal
// instead of picking a silent default.
// The fix is to say what you mean: (a ?? b) || c or a ?? (b || c).
// Chaining the same operator - a ?? b ?? c - is perfectly legal.

// ---- CODE ----
const primaryValue = null;
const secondaryValue = 0;
const finalFallback = "default";

// The illegal form only exists inside eval, since it will not parse otherwise.
try {
  eval("primaryValue ?? secondaryValue || finalFallback");
} catch (error) {
  console.log("caught:", error.name + ":", error.message);
}

// Both explicit groupings, and they really do differ.
console.log("(a ?? b) || c :", (primaryValue ?? secondaryValue) || finalFallback);
console.log("a ?? (b || c) :", primaryValue ?? (secondaryValue || finalFallback));

// Same operator chained is fine.
console.log("a ?? b ?? c   :", primaryValue ?? secondaryValue ?? finalFallback);
console.log("null ?? undefined ?? 'last':", null ?? undefined ?? "last");

// Mixing ?? with && is illegal too.
try {
  eval("true && null ?? 'x'");
} catch (error) {
  console.log("caught:", error.name + ":", error.message);
}
console.log("with parentheses:", (true && null) ?? "x");

// ---- OUTPUT ----
// caught: SyntaxError: Unexpected token '||'
// (a ?? b) || c : default
// a ?? (b || c) : default
// a ?? b ?? c   : 0
// null ?? undefined ?? 'last': last
// caught: SyntaxError: Unexpected token '??'
// with parentheses: x

// ---- ANSWER ----
// ?? cannot sit next to || or && without parentheses, because the two groupings
// give different results - write them explicitly.
