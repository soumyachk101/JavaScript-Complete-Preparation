/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the complete list of falsy values in JavaScript, and how many are
// there in total?

// ---- EXPLANATION ----
// The list of falsy values is short, and it's the easiest thing to memorize.
// false, 0, -0, 0n (BigInt zero), "" (empty string), null, undefined, NaN.
// Apart from these 8, EVERY other value in JS is truthy.
// That means [] is truthy, {} is truthy, "0" is truthy, "false" is truthy, functions are truthy.
// Beginners often try to memorize "which are truthy" the wrong way -> that list is endless.
// So just remember the falsy list, everything else is automatically truthy.

// ---- CODE ----
const falsyLabels = ["false", "0", "-0", "0n", '"" (empty string)', "null", "undefined", "NaN"];
const falsyValues = [false, 0, -0, 0n, "", null, undefined, NaN];

console.log("The falsy values:");
for (let index = 0; index < falsyValues.length; index++) {
  console.log(" ", falsyLabels[index], "-> Boolean() =", Boolean(falsyValues[index]));
}

console.log("Total falsy values:", falsyValues.length);

console.log("Now some truthy examples:");
const truthyLabels = ['"0"', '"false"', "[]", "{}", "-1", "Infinity"];
const truthyValues = ["0", "false", [], {}, -1, Infinity];
for (let index = 0; index < truthyValues.length; index++) {
  console.log(" ", truthyLabels[index], "-> Boolean() =", Boolean(truthyValues[index]));
}

// ---- OUTPUT ----
// The falsy values:
//   false -> Boolean() = false
//   0 -> Boolean() = false
//   -0 -> Boolean() = false
//   0n -> Boolean() = false
//   "" (empty string) -> Boolean() = false
//   null -> Boolean() = false
//   undefined -> Boolean() = false
//   NaN -> Boolean() = false
// Total falsy values: 8
// Now some truthy examples:
//   "0" -> Boolean() = true
//   "false" -> Boolean() = true
//   [] -> Boolean() = true
//   {} -> Boolean() = true
//   -1 -> Boolean() = true
//   Infinity -> Boolean() = true

// ---- ANSWER ----
// Falsy: false, 0, -0, 0n, "", null, undefined, NaN -> 8 total.
// Apart from these 8, everything else in JS is truthy.
