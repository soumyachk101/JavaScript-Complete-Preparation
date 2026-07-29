/* =============================================================
   05-Loops / 08-practice-problems / Q05
   ============================================================= */

// ---- QUESTION ----
// Reverse a string using a loop, and also with a one-line trick.

// ---- EXPLANATION ----
// Strings are IMMUTABLE, meaning text[0] = "x" doesn't work. So you need
// to build a new string. Loop from the end to the start, adding characters
// as you go — start at index length - 1, since that's the last valid
// index. For a one-line approach: split("") -> reverse() -> join("").

// ---- CODE ----
const originalText = "javascript";

let reversedText = "";
for (let currentIndex = originalText.length - 1; currentIndex >= 0; currentIndex--) {
  reversedText += originalText[currentIndex];
}

console.log("Original:", originalText);
console.log("Reversed with a loop:", reversedText);
console.log("Reversed in one line:", originalText.split("").reverse().join(""));

// Strings cannot be mutated
const testText = "abc";
testText[0] = "z";
console.log("after trying to change it:", testText);

// ---- OUTPUT ----
// Original: javascript
// Reversed with a loop: tpircsavaj
// Reversed in one line: tpircsavaj
// after trying to change it: abc

// ---- ANSWER ----
// Strings can't be mutated, you must build a new one; the last index is length - 1.
