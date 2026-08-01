/* =============================================================
   12-ES6-Features / 04-destructuring / Q03
   ============================================================= */

// ---- QUESTION ----
// When exactly does a default value in an array destructuring pattern take
// effect?

// ---- EXPLANATION ----
// You can attach a default to any position with name = fallback, and the
// fallback is used when that position produces undefined.
// undefined is the only trigger: a stored null, 0, "" or false is a real value,
// so the default is skipped and you keep what was in the array.
// Defaults were added so short arrays and optional trailing values do not force
// a separate undefined check on every binding.
// The trap is expecting null to be replaced the way || would replace it - it is
// not, and null flows straight through.

// ---- CODE ----
const partialSettings = ["dark"];
const [themeName = "light", fontSize = 14] = partialSettings;
console.log("theme:", themeName);
console.log("fontSize (missing, default used):", fontSize);

const storedValues = [null, undefined, 0, ""];
const [fromNull = "fallback", fromUndefined = "fallback"] = storedValues;
console.log("null keeps null:", fromNull);
console.log("undefined takes default:", fromUndefined);

const [, , fromZero = 99, fromEmptyString = "fallback"] = storedValues;
console.log("zero is kept:", fromZero);
console.log("empty string is kept:", JSON.stringify(fromEmptyString));

// a default expression is only evaluated when it is actually needed
function buildFallback() {
  console.log("buildFallback ran");
  return "computed";
}
const [presentValue = buildFallback()] = ["already here"];
console.log("present value:", presentValue);

// ---- OUTPUT ----
// theme: dark
// fontSize (missing, default used): 14
// null keeps null: null
// undefined takes default: fallback
// zero is kept: 0
// empty string is kept: ""
// present value: already here

// ---- ANSWER ----
// The default applies only when the position yields undefined; null, 0, "" and
// false are kept as-is, and the default expression is evaluated lazily.
