/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q24
   ============================================================= */

// ---- QUESTION ----
// How can a safe `hasValue()` helper be written that reports whether a value is
// really present (not just truthy), and how does it behave against every falsy
// value plus empty strings, arrays and objects?

// ---- EXPLANATION ----
// In a real project, "does the value exist" doesn't just mean truthy.
// null, undefined -> missing. NaN -> missing (failed calculation).
// A string with only spaces -> missing. An empty array/object -> missing.
// But 0, false, "0" -> these are real values, they should be treated as PRESENT.
// Writing these rules in one place gives consistent behavior everywhere.
// Finally, we test the rule against every falsy value to prove it.

// ---- CODE ----
function hasValue(candidate) {
  if (candidate === null || candidate === undefined) return false;
  if (typeof candidate === "number" && Number.isNaN(candidate)) return false;
  if (typeof candidate === "string") return candidate.trim().length > 0;
  if (Array.isArray(candidate)) return candidate.length > 0;
  if (typeof candidate === "object") return Object.keys(candidate).length > 0;
  return true;
}

const testLabels = [
  "false", "0", "-0", "0n", '""', '"   "', "null", "undefined", "NaN",
  '"0"', "[]", "[1]", "{}", "{theme}", "42", '"hi"', "function",
];
const testValues = [
  false, 0, -0, 0n, "", "   ", null, undefined, NaN,
  "0", [], [1], {}, { theme: "dark" }, 42, "hi", function noop() {},
];

for (let index = 0; index < testValues.length; index++) {
  const currentValue = testValues[index];
  console.log(
    testLabels[index].padEnd(10),
    "| truthy:", String(Boolean(currentValue)).padEnd(5),
    "| hasValue:", hasValue(currentValue)
  );
}

console.log("Where the difference shows up:");
console.log('  0 -> truthy false, hasValue', hasValue(0));
console.log('  false -> truthy false, hasValue', hasValue(false));
console.log('  "   " -> truthy true, hasValue', hasValue("   "));
console.log("  [] -> truthy true, hasValue", hasValue([]));
console.log("  {} -> truthy true, hasValue", hasValue({}));

// ---- OUTPUT ----
// false      | truthy: false | hasValue: true
// 0          | truthy: false | hasValue: true
// -0         | truthy: false | hasValue: true
// 0n         | truthy: false | hasValue: true
// ""         | truthy: false | hasValue: false
// "   "      | truthy: true  | hasValue: false
// null       | truthy: false | hasValue: false
// undefined  | truthy: false | hasValue: false
// NaN        | truthy: false | hasValue: false
// "0"        | truthy: true  | hasValue: true
// []         | truthy: true  | hasValue: false
// [1]        | truthy: true  | hasValue: true
// {}         | truthy: true  | hasValue: false
// {theme}    | truthy: true  | hasValue: true
// 42         | truthy: true  | hasValue: true
// "hi"       | truthy: true  | hasValue: true
// function   | truthy: true  | hasValue: true
// Where the difference shows up:
//   0 -> truthy false, hasValue true
//   false -> truthy false, hasValue true
//   "   " -> truthy true, hasValue false
//   [] -> truthy true, hasValue false
//   {} -> truthy true, hasValue false

// ---- ANSWER ----
// hasValue() returns false for null/undefined/NaN/empty string/empty array/empty object,
// but treats 0 and false as real values - something plain truthiness can't do.
