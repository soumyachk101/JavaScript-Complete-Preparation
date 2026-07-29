/* =============================================================
   08-Strings / 01-string-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// Do spaces and tabs count towards a string's .length, and how does trim() change it?

// ---- EXPLANATION ----
// Spaces, tabs, and newlines are all normal characters, so they count towards .length.
// trim() only removes whitespace from both ends, leaving spaces in the middle untouched.
// The trap is that if a user enters " " (just a space) in a form, the length
// is 1, so a check like if (input.length) becomes true, letting an
// effectively empty form pass through. You should trim() first and then
// check the length.

// ---- CODE ----
const paddedName = "  Soumya Chakraborty  ";
const onlySpaces = "   ";

console.log("padded ->", JSON.stringify(paddedName));
console.log("padded length ->", paddedName.length);
console.log("after trim ->", JSON.stringify(paddedName.trim()));
console.log("trim length ->", paddedName.trim().length);
console.log("only spaces length ->", onlySpaces.length);
console.log("only spaces trim length ->", onlySpaces.trim().length);
console.log("valid check without trim ->", Boolean(onlySpaces.length));
console.log("valid check with trim ->", Boolean(onlySpaces.trim().length));

// ---- OUTPUT ----
// padded -> "  Soumya Chakraborty  "
// padded length -> 22
// after trim -> "Soumya Chakraborty"
// trim length -> 18
// only spaces length -> 3
// only spaces trim length -> 0
// valid check without trim -> true
// valid check with trim -> false

// ---- ANSWER ----
// Spaces are characters too, so they count towards length; trim() first before validating.
