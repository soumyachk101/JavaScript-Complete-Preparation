/* =============================================================
   08-Strings / 01-string-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you read a single character from a string using square bracket index access?

// ---- EXPLANATION ----
// String indexing starts at 0, so the first character is at [0].
// What you get back from bracket access is itself a string, containing a
// single character. JavaScript has no separate "char" type, so typeof
// always reports string. The trap is thinking the first character is at
// [1], which leads to an off-by-one bug.

// ---- CODE ----
const fruitName = "mango";

console.log("fruitName ->", fruitName);
console.log("index 0 ->", fruitName[0]);
console.log("index 1 ->", fruitName[1]);
console.log("index 4 ->", fruitName[4]);
console.log("typeof fruitName[0] ->", typeof fruitName[0]);
console.log("one by one ->");
for (let charIndex = 0; charIndex < fruitName.length; charIndex++) {
  console.log("  index", charIndex, "->", fruitName[charIndex]);
}

// ---- OUTPUT ----
// fruitName -> mango
// index 0 -> m
// index 1 -> a
// index 4 -> o
// typeof fruitName[0] -> string
// one by one ->
//   index 0 -> m
//   index 1 -> a
//   index 2 -> n
//   index 3 -> g
//   index 4 -> o

// ---- ANSWER ----
// Use someString[index] to get a character, indexing starts at 0, and the result is also a string.
