/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q10
   ============================================================= */

// ---- QUESTION ----
// What does charCodeAt(index) return, and what happens for an out-of-range index?

// ---- BEKKHA (Bangla) ----
// charCodeAt(index) oi position-er UTF-16 code unit number (0 - 65535) dey.
// Index na dile default 0 dhore. Range-er baire index dile error noy,
// NaN return kore - ei silent NaN-tai trap, karon comparison chup chap fail kore.
// Tai loop-e length check kore tarpor use kora bhalo.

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

// ---- UTTOR (short answer) ----
// charCodeAt oi index-er UTF-16 code unit number dey.
// Range-er baire hole NaN dey, error dey na.
