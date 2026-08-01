/* =============================================================
   12-ES6-Features / 04-destructuring / Q12
   ============================================================= */

// ---- QUESTION ----
// Why is destructuring a missing key harmless while destructuring null or
// undefined throws?

// ---- EXPLANATION ----
// Looking up an absent property on a real object returns undefined, so the
// binding is simply undefined and nothing goes wrong.
// The source itself is different: destructuring first coerces the right-hand
// side to an object, and null and undefined cannot be coerced, so a TypeError is
// thrown before any property is read.
// This is the same rule that makes null.anything fail, surfaced at the moment of
// destructuring.
// The trap is a function that returns null on failure - guard with a default or
// with ?? {} before you destructure it.

// ---- CODE ----
const sparseRecord = { title: "Report" };

const { title, author } = sparseRecord;
console.log("present key:", title);
console.log("missing key is undefined:", author);
console.log("no error was thrown for the missing key");

try {
  const { anything } = null;
  console.log("never reached:", anything);
} catch (error) {
  console.log("null error name:", error.constructor.name);
  console.log("null error message:", error.message);
}

try {
  const { anything } = undefined;
  console.log("never reached:", anything);
} catch (error) {
  console.log("undefined error name:", error.constructor.name);
  console.log("undefined error message:", error.message);
}

// the safe patterns
function loadProfile() {
  return null;
}
const { displayName = "guest" } = loadProfile() ?? {};
console.log("guarded with ?? {}:", displayName);

const { displayName: otherName = "guest" } = loadProfile() || {};
console.log("guarded with || {}:", otherName);

// ---- OUTPUT ----
// present key: Report
// missing key is undefined: undefined
// no error was thrown for the missing key
// null error name: TypeError
// null error message: Cannot destructure property 'anything' of 'null' as it is null.
// undefined error name: TypeError
// undefined error message: Cannot destructure property 'anything' of 'undefined' as it is undefined.
// guarded with ?? {}: guest
// guarded with || {}: guest

// ---- ANSWER ----
// A missing key just yields undefined, but null and undefined cannot be coerced
// to an object, so destructuring them throws a TypeError - guard with ?? {}.
