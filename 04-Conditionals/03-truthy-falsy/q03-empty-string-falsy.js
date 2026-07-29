/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q03
   ============================================================= */

// ---- QUESTION ----
// Why is an empty string falsy while any non-empty string is truthy, and how
// can this be used to check whether a user typed something?

// ---- EXPLANATION ----
// "" (empty string) is falsy, because it has no characters at all.
// Even a single character makes the string truthy.
// Even " " (one space) is truthy, because a space is still a character.
// So form validation can use `if (inputValue)` to check "did the user type something".
// But whitespace-only input won't be caught this way -> trim() is needed for that.

// ---- CODE ----
const emptyInput = "";
const filledInput = "Soumya";
const spaceInput = " ";

console.log("emptyInput length =", emptyInput.length, "-> Boolean =", Boolean(emptyInput));
console.log("filledInput length =", filledInput.length, "-> Boolean =", Boolean(filledInput));
console.log("spaceInput length =", spaceInput.length, "-> Boolean =", Boolean(spaceInput));

if (emptyInput) {
  console.log("This line won't print for emptyInput");
} else {
  console.log("emptyInput is falsy -> the user typed nothing");
}

if (filledInput) {
  console.log("filledInput is truthy -> the user typed:", filledInput);
}

// ---- OUTPUT ----
// emptyInput length = 0 -> Boolean = false
// filledInput length = 6 -> Boolean = true
// spaceInput length = 1 -> Boolean = true
// emptyInput is falsy -> the user typed nothing
// filledInput is truthy -> the user typed: Soumya

// ---- ANSWER ----
// "" is the only falsy string, every other string is truthy.
// if (inputValue) catches empty input, but whitespace-only input isn't caught this way.
