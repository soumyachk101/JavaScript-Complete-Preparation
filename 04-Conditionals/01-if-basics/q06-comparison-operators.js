/* =============================================================
   04-Conditionals / 01-if-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// How do the comparison operators >, <, >= and <= behave inside an `if`
// condition, and what boolean value does each one produce?

// ---- EXPLANATION ----
// A comparison operator compares two values and returns a boolean.
// `>` means greater than, `<` means less than, `>=` means greater than or
// equal to, `<=` means less than or equal to.
// Beginner trap: confusing `>` with `>=`. `75 > 75` is false, but `75 >= 75`
// is true.
// Logging the condition's value beforehand makes it much easier to find bugs.

// ---- CODE ----
const studentMarks = 75;
const passMarks = 33;

console.log("studentMarks =", studentMarks);
console.log("studentMarks > passMarks ->", studentMarks > passMarks);
console.log("studentMarks < passMarks ->", studentMarks < passMarks);
console.log("studentMarks > 75 ->", studentMarks > 75);
console.log("studentMarks >= 75 ->", studentMarks >= 75);
console.log("studentMarks <= 74 ->", studentMarks <= 74);

if (studentMarks > passMarks) {
  console.log("Passed");
}

if (studentMarks >= 75) {
  console.log("In the distinction range");
}

if (studentMarks <= 74) {
  console.log("This line won't print");
}

// ---- OUTPUT ----
// studentMarks = 75
// studentMarks > passMarks -> true
// studentMarks < passMarks -> false
// studentMarks > 75 -> false
// studentMarks >= 75 -> true
// studentMarks <= 74 -> false
// Passed
// In the distinction range

// ---- ANSWER ----
// A comparison operator gives a boolean, and that becomes the if's condition.
// >= and > differ: for equal values >= is true, but > is false.
