/* =============================================================
   08-Strings / 02-search-methods / Q05
   ============================================================= */

// ---- QUESTION ----
// What value does indexOf() return when the substring is not found, and why that value?

// ---- EXPLANATION ----
// When not found, indexOf() returns -1, because -1 can never be a valid index.
// Valid indexes range from 0 to length-1, so -1 is a safe "not found" signal.
// The trap: -1 is a truthy value, so checking with if(index) is wrong.
// Always compare explicitly with === -1 or !== -1.

// ---- CODE ----
const bookTitle = "Clean Code";

const foundIndex = bookTitle.indexOf("Python");
console.log("title ->", bookTitle);
console.log("indexOf Python ->", foundIndex);
console.log("is missing ->", foundIndex === -1);
console.log("-1 is truthy ->", Boolean(-1));

// ---- OUTPUT ----
// title -> Clean Code
// indexOf Python -> -1
// is missing -> true
// -1 is truthy -> true

// ---- ANSWER ----
// -1 is returned when not found; and since -1 is truthy, you must check with === -1.
