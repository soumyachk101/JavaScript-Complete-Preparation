/* =============================================================
   08-Strings / 01-string-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the difference between charAt(index) and [index] when the index is out of range?

// ---- EXPLANATION ----
// At a valid index, both give exactly the same character — no difference there.
// But when the index is out of range, bracket access gives undefined, while
// charAt gives an empty string "" — these are quite different things.
// The trap is that calling .toUpperCase() on undefined throws a TypeError,
// but calling it on "" silently returns "", so the bug stays hidden.

// ---- CODE ----
const shortWord = "cat";

console.log("bracket [1] ->", shortWord[1]);
console.log("charAt(1) ->", shortWord.charAt(1));
console.log("bracket [10] ->", shortWord[10]);
console.log("charAt(10) ->", JSON.stringify(shortWord.charAt(10)));
console.log("charAt(10) length ->", shortWord.charAt(10).length);

try {
  console.log(shortWord[10].toUpperCase());
} catch (outOfRangeError) {
  console.log("calling a method on undefined ->", outOfRangeError.message);
}

// ---- OUTPUT ----
// bracket [1] -> a
// charAt(1) -> a
// bracket [10] -> undefined
// charAt(10) -> ""
// charAt(10) length -> 0
// calling a method on undefined -> Cannot read properties of undefined (reading 'toUpperCase')

// ---- ANSWER ----
// Out of range, bracket access gives undefined, while charAt gives an empty string "".
