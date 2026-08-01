/* =============================================================
   03-Operators / 04-logical-and-others / Q26
   ============================================================= */

// ---- QUESTION ----
// How do ==, ===, ?? and || compare side by side, and when should each be used?

// ---- EXPLANATION ----
// These four operators solve different problems and are easy to blur together:
// == and === COMPARE two values for equality and return a boolean; ?? and ||
// CHOOSE one of two values and return whichever operand was picked.
// === compares type and value with no conversion; == converts operands first,
// which is why "5" == 5 is true but "5" === 5 is false.
// || falls back on any falsy value (0, "", false, null, undefined, NaN); ??
// falls back only on null and undefined, which is almost always what "missing"
// really means.
// Default choice in modern code: === for comparisons, ?? for fallbacks, and
// reach for == or || only when you specifically want their looser behaviour.

// ---- CODE ----
console.log("--- == vs === ---");
console.log('"5" == 5  :', "5" == 5, "  (converts first)");
console.log('"5" === 5 :', "5" === 5, "  (no conversion, different types)");
console.log("0 == false  :", 0 == false);
console.log("0 === false :", 0 === false);
console.log("null == undefined  :", null == undefined, "  (special-cased true)");
console.log("null === undefined :", null === undefined);

console.log("--- ?? vs || ---");
const testInputs = [0, "", false, NaN, null, undefined, "value"];
const labelFor = (value) => (Number.isNaN(value) ? "NaN" : String(value));
for (const input of testInputs) {
  console.log(
    labelFor(input).padEnd(9),
    "| ||:", String(input || "FALLBACK").padEnd(8),
    "| ??:", String(input ?? "FALLBACK").padEnd(8)
  );
}

console.log("--- all four together on one value ---");
const configuredRetries = 0; // a legitimate, meaningful zero
console.log("configuredRetries == null  :", configuredRetries == null, "  (loose null-or-undefined check)");
console.log("configuredRetries === 0    :", configuredRetries === 0);
console.log("configuredRetries || 5     :", configuredRetries || 5, "  (wrong: treats real 0 as missing)");
console.log("configuredRetries ?? 5     :", configuredRetries ?? 5, "  (right: 0 is kept)");

// ---- OUTPUT ----
// --- == vs === ---
// "5" == 5  : true   (converts first)
// "5" === 5 : false   (no conversion, different types)
// 0 == false  : true
// 0 === false : false
// null == undefined  : true   (special-cased true)
// null === undefined : false
// --- ?? vs || ---
// 0         | ||: FALLBACK | ??: 0       
//           | ||: FALLBACK | ??:         
// false     | ||: FALLBACK | ??: false   
// NaN       | ||: FALLBACK | ??: NaN     
// null      | ||: FALLBACK | ??: FALLBACK
// undefined | ||: FALLBACK | ??: FALLBACK
// value     | ||: value    | ??: value   
// --- all four together on one value ---
// configuredRetries == null  : false   (loose null-or-undefined check)
// configuredRetries === 0    : true
// configuredRetries || 5     : 5   (wrong: treats real 0 as missing)
// configuredRetries ?? 5     : 0   (right: 0 is kept)

// ---- ANSWER ----
// == and === answer "are these equal" (=== without conversion, the safer
// default); ?? and || answer "which value do I use" (?? only for null/undefined,
// the safer default) - pick === and ?? unless you specifically need the looser
// behaviour.
