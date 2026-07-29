/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q10
   ============================================================= */

// ---- QUESTION ----
// What does charCodeAt(index) return, and what happens for an out-of-range index?

// ---- EXPLANATION ----
// charCodeAt(index) returns that position's UTF-16 code unit number (0 - 65535).
// If no index is given, it defaults to 0. An out-of-range index isn't an
// error — it returns NaN — and that silent NaN is the trap, since a
// comparison then fails silently.
// It's good practice to check the length before using it in a loop.

// ---- CODE ----
const sampleWord = "Code";
console.log("word ->", sampleWord);
console.log("charCodeAt(0) ->", sampleWord.charCodeAt(0));
console.log("charCodeAt(3) ->", sampleWord.charCodeAt(3));
console.log("no argument (default 0) ->", sampleWord.charCodeAt());

const outOfRangeCode = sampleWord.charCodeAt(99);
console.log("charCodeAt(99) ->", outOfRangeCode);
console.log("is it NaN? ->", Number.isNaN(outOfRangeCode));

for (let position = 0; position < sampleWord.length; position++) {
  console.log("char", sampleWord[position], "-> code", sampleWord.charCodeAt(position));
}

// ---- OUTPUT ----
// word -> Code
// charCodeAt(0) -> 67
// charCodeAt(3) -> 101
// no argument (default 0) -> 67
// charCodeAt(99) -> NaN
// is it NaN? -> true
// char C -> code 67
// char o -> code 111
// char d -> code 100
// char e -> code 101

// ---- ANSWER ----
// charCodeAt gives the UTF-16 code unit number at that index.
// Out of range, it gives NaN, not an error.
