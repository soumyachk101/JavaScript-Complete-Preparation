/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q13
   ============================================================= */

// ---- QUESTION ----
// Why is a string containing only spaces `"   "` truthy, and how should a form
// input be validated so that whitespace-only input is rejected?

// ---- EXPLANATION ----
// A string's truthiness only looks at length, not the meaning of the characters inside.
// "   " has length 3, so it's truthy - even though the user typed nothing meaningful.
// Even " " (a single space) is truthy, because a space is still a character.
// Because of this, `if (userInput)` lets whitespace-only input pass -> a validation bug.
// The correct way: call `userInput.trim()` first, then check truthiness.
// trim() removes whitespace (spaces, tabs, newlines) from the start and end.

// ---- CODE ----
const spaceOnlyInput = "   ";
const realInput = "  Soumya  ";

console.log("spaceOnlyInput length =", spaceOnlyInput.length);
console.log("Boolean(spaceOnlyInput) =", Boolean(spaceOnlyInput));

if (spaceOnlyInput) {
  console.log("Wrong way -> treated as valid, but it's actually empty");
}

const trimmedSpaceInput = spaceOnlyInput.trim();
console.log("After trim =", JSON.stringify(trimmedSpaceInput), "length =", trimmedSpaceInput.length);

if (trimmedSpaceInput) {
  console.log("This line won't run");
} else {
  console.log("Correct way -> empty after trim, input rejected");
}

const trimmedRealInput = realInput.trim();
console.log("realInput after trim =", JSON.stringify(trimmedRealInput));
if (trimmedRealInput) {
  console.log("Correct way -> got the real name:", trimmedRealInput);
}

// ---- OUTPUT ----
// spaceOnlyInput length = 3
// Boolean(spaceOnlyInput) = true
// Wrong way -> treated as valid, but it's actually empty
// After trim = "" length = 0
// Correct way -> empty after trim, input rejected
// realInput after trim = "Soumya"
// Correct way -> got the real name: Soumya

// ---- ANSWER ----
// "   " is truthy, because its length isn't 0.
// When validating a form, always call value.trim() before checking truthiness.
