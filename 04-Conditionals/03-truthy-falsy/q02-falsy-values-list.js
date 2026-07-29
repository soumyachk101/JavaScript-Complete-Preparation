/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the complete list of falsy values in JavaScript, and how many are
// there in total?

// ---- BEKKHA (Bangla) ----
// Falsy value-er list-ta khub choto, mukhostho kore fela shob theke shohoj.
// false, 0, -0, 0n (BigInt zero), "" (empty string), null, undefined, NaN.
// Ei 8-ta chhara baki JS-er SOB value truthy.
// Mane [] truthy, {} truthy, "0" truthy, "false" truthy, function truthy.
// Beginner-ra ulto shekhe: "kon gulo truthy" mukhostho korte jay -> list-ta ononto.
// Tai sudhu falsy list mone rakho, baki sob automatic truthy.

// ---- CODE ----
const falsyLabels = ["false", "0", "-0", "0n", '"" (empty string)', "null", "undefined", "NaN"];
const falsyValues = [false, 0, -0, 0n, "", null, undefined, NaN];

console.log("Falsy value gulo:");
for (let index = 0; index < falsyValues.length; index++) {
  console.log(" ", falsyLabels[index], "-> Boolean() =", Boolean(falsyValues[index]));
}

console.log("Moot falsy value:", falsyValues.length, "ta");

console.log("Ekhon kichu truthy example:");
const truthyLabels = ['"0"', '"false"', "[]", "{}", "-1", "Infinity"];
const truthyValues = ["0", "false", [], {}, -1, Infinity];
for (let index = 0; index < truthyValues.length; index++) {
  console.log(" ", truthyLabels[index], "-> Boolean() =", Boolean(truthyValues[index]));
}

// ---- OUTPUT ----
// Falsy value gulo:
//   false -> Boolean() = false
//   0 -> Boolean() = false
//   -0 -> Boolean() = false
//   0n -> Boolean() = false
//   "" (empty string) -> Boolean() = false
//   null -> Boolean() = false
//   undefined -> Boolean() = false
//   NaN -> Boolean() = false
// Moot falsy value: 8 ta
// Ekhon kichu truthy example:
//   "0" -> Boolean() = true
//   "false" -> Boolean() = true
//   [] -> Boolean() = true
//   {} -> Boolean() = true
//   -1 -> Boolean() = true
//   Infinity -> Boolean() = true

// ---- UTTOR (short answer) ----
// Falsy: false, 0, -0, 0n, "", null, undefined, NaN -> moot 8 ta.
// Ei 8-ta chhara JS-er baki sob value truthy.
