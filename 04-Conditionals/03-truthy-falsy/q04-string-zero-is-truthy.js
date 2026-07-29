/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q04
   ============================================================= */

// ---- QUESTION ----
// Why is the string "0" truthy when the number 0 is falsy, and what bug does
// this cause when reading values from a form or from localStorage?

// ---- EXPLANATION ----
// The number 0 is falsy, because 0 means "nothing".
// But the string "0" is a string with one character -> length 1 -> truthy.
// A string's truthiness only looks at its length, not its meaning.
// Form input, URL query params, and localStorage always give you a STRING.
// So when "0" arrives, `if (value)` becomes true, which is often a bug.
// Correct approach: convert with Number(value) first, then compare.

// ---- CODE ----
const numberZero = 0;
const stringZero = "0";

console.log("numberZero =", numberZero, "-> Boolean =", Boolean(numberZero));
console.log("stringZero =", JSON.stringify(stringZero), "-> Boolean =", Boolean(stringZero));

const stockFromForm = "0";
if (stockFromForm) {
  console.log("Wrong way -> if (stockFromForm) is true, looks like there's stock");
}

const stockAsNumber = Number(stockFromForm);
console.log("stockAsNumber =", stockAsNumber, "-> Boolean =", Boolean(stockAsNumber));
if (stockAsNumber > 0) {
  console.log("Correct way -> there is stock");
} else {
  console.log("Correct way -> out of stock (0)");
}

// ---- OUTPUT ----
// numberZero = 0 -> Boolean = false
// stringZero = "0" -> Boolean = true
// Wrong way -> if (stockFromForm) is true, looks like there's stock
// stockAsNumber = 0 -> Boolean = false
// Correct way -> out of stock (0)

// ---- ANSWER ----
// "0" is a non-empty string so it's truthy, but the number 0 is falsy.
// Convert string input with Number() first, then compare it.
