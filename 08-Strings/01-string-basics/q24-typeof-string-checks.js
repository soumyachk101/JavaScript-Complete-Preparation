/* =============================================================
   08-Strings / 01-string-basics / Q24
   ============================================================= */

// ---- QUESTION ----
// What is the most reliable way to check whether a value is really a string?

// ---- EXPLANATION ----
// typeof value === "string" is the standard check, and it works correctly
// for "" too, because typeof doesn't care about truthy/falsy.
// But an object created with new String() has typeof "object", so to catch
// that rare case you'd need instanceof or an OR combined with typeof.
// The trap is that checking with if (value) doesn't treat "" as a valid
// string, and a number or array could also accidentally slip through.

// ---- CODE ----
const testValues = ["", "hello", 5, true, null, undefined, [], new String("wrapped")];

for (const testValue of testValues) {
  console.log(
    "value ->", JSON.stringify(testValue),
    "| typeof ->", typeof testValue,
    "| is string? ->", typeof testValue === "string"
  );
}

console.log('typeof "" === "string" ->', typeof "" === "string");
console.log("catching a wrapper with instanceof ->", new String("wrapped") instanceof String);

// ---- OUTPUT ----
// value -> "" | typeof -> string | is string? -> true
// value -> "hello" | typeof -> string | is string? -> true
// value -> 5 | typeof -> number | is string? -> false
// value -> true | typeof -> boolean | is string? -> false
// value -> null | typeof -> object | is string? -> false
// value -> undefined | typeof -> undefined | is string? -> false
// value -> [] | typeof -> object | is string? -> false
// value -> "wrapped" | typeof -> object | is string? -> false
// typeof "" === "string" -> true
// catching a wrapper with instanceof -> true

// ---- ANSWER ----
// Use typeof value === "string"; catching a new String() object needs instanceof.
