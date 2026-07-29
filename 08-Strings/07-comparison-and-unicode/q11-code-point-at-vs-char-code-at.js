/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q11
   ============================================================= */

// ---- QUESTION ----
// For an emoji, how does codePointAt(0) differ from charCodeAt(0)?

// ---- EXPLANATION ----
// A character like an emoji lies outside the BMP, so in UTF-16 it's
// written with two code units (a surrogate pair). charCodeAt only gives
// the first half — which alone isn't a valid character.
// codePointAt combines both halves and gives the real, full code point.
// So when working with emoji, always use codePointAt.

// ---- CODE ----
const grinningFace = "\u{1F600}";
console.log("emoji ->", grinningFace);

console.log("charCodeAt(0) ->", grinningFace.charCodeAt(0));
console.log("charCodeAt(1) ->", grinningFace.charCodeAt(1));
console.log("codePointAt(0) ->", grinningFace.codePointAt(0));

console.log("codePointAt as hex ->", grinningFace.codePointAt(0).toString(16));

const plainLetter = "A";
console.log("for plain A -> charCodeAt", plainLetter.charCodeAt(0), "| codePointAt", plainLetter.codePointAt(0));

// ---- OUTPUT ----
// emoji -> 😀
// charCodeAt(0) -> 55357
// charCodeAt(1) -> 56832
// codePointAt(0) -> 128512
// codePointAt as hex -> 1f600
// for plain A -> charCodeAt 65 | codePointAt 65

// ---- ANSWER ----
// charCodeAt gives only the first half of a surrogate pair.
// codePointAt gives the full code point — that's the correct one for emoji.
