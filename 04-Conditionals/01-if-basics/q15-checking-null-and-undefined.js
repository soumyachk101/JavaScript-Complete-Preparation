/* =============================================================
   04-Conditionals / 01-if-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you safely check for null and undefined in an `if` condition, and
// what does the special `value == null` check cover?

// ---- EXPLANATION ----
// null means "intentionally left empty", undefined means "the value was
// never set at all".
// `=== null` only catches null, `=== undefined` only catches undefined.
// `== null` is a famous exception: it catches BOTH null and undefined,
// and no other value (0, "", false). So it's safe and concise.
// Rule: `==` is fine only in this one case, everywhere else write `===`.

// ---- CODE ----
const userEmail = null;
let userPhone;
const userCity = "Kolkata";

console.log("userEmail =", userEmail);
console.log("userPhone =", userPhone);
console.log("userEmail == null ->", userEmail == null);
console.log("userPhone == null ->", userPhone == null);
console.log("userCity == null ->", userCity == null);
console.log("0 == null ->", 0 == null);

if (userEmail === null) {
  console.log("userEmail is specifically null");
}

if (userPhone === undefined) {
  console.log("userPhone is specifically undefined");
}

if (userEmail == null) {
  console.log("== null catches both null and undefined at once");
}

if (userCity != null) {
  console.log("userCity is set:", userCity);
}

// ---- OUTPUT ----
// userEmail = null
// userPhone = undefined
// userEmail == null -> true
// userPhone == null -> true
// userCity == null -> false
// 0 == null -> false
// userEmail is specifically null
// userPhone is specifically undefined
// == null catches both null and undefined at once
// userCity is set: Kolkata

// ---- ANSWER ----
// === null and === undefined catch each one separately, but == null catches both.
// 0 or "" are not caught by == null, so this check is safe.
