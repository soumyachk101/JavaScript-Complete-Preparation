/* =============================================================
   05-Loops / 05-for-of-for-in / Q08
   ============================================================= */

// ---- QUESTION ----
// Does `for...of` work on a string? How does it handle an emoji?

// ---- EXPLANATION ----
// Yes, strings are iterable — you get one character per step.
// A big advantage: for...of correctly treats an emoji as ONE unit, because it
// walks code points. But .length and str[index] work on UTF-16 code units, so
// they split an emoji into two useless halves called surrogates.
// The code below prints code points as hex so the comparison is exact.

// ---- CODE ----
const grinningFace = String.fromCodePoint(0x1f600);
const messageText = "hi" + grinningFace;

console.log("length property says:", messageText.length);

console.log("using for...of:");
for (const character of messageText) {
  console.log("  unit length:", character.length,
              "| code point:", character.codePointAt(0).toString(16));
}

console.log("using index (breaks the emoji apart):");
for (let index = 0; index < messageText.length; index++) {
  console.log("  index", index,
              "| code unit:", messageText.charCodeAt(index).toString(16));
}

// ---- OUTPUT ----
// length property says: 4
// using for...of:
//   unit length: 1 | code point: 68
//   unit length: 1 | code point: 69
//   unit length: 2 | code point: 1f600
// using index (breaks the emoji apart):
//   index 0 | code unit: 68
//   index 1 | code unit: 69
//   index 2 | code unit: d83d
//   index 3 | code unit: de00

// ---- ANSWER ----
// Yes it works, and it treats an emoji as one unit — an index-based loop
// splits it into two surrogate halves instead.
