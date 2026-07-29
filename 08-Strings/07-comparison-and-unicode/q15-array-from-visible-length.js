/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you count the visible characters of a string that contains emoji?

// ---- EXPLANATION ----
// Array.from(text).length uses the string's iterator, so a surrogate pair
// counts as one character — much more accurate than .length.
// However, it counts code points, not graphemes: an emoji with a flag or
// skin tone (multiple joined code points) can still count as 2 or more.
// For simple emoji, this is the practical solution.

// ---- CODE ----
const captionText = "ok\u{1F44D}\u{1F600}";
console.log("caption ->", captionText);

console.log(".length (code units) ->", captionText.length);
console.log("Array.from length (code points) ->", Array.from(captionText).length);
console.log("spread length (same thing) ->", [...captionText].length);

console.log("each visible char ->", Array.from(captionText).join(" | "));

const flagEmoji = "\u{1F1EE}\u{1F1F3}";
console.log("flag Array.from length ->", Array.from(flagEmoji).length, "-> not a grapheme count, a code point count");

// ---- OUTPUT ----
// caption -> ok👍😀
// .length (code units) -> 6
// Array.from length (code points) -> 4
// spread length (same thing) -> 4
// each visible char -> o | k | 👍 | 😀
// flag Array.from length -> 2 -> not a grapheme count, a code point count

// ---- ANSWER ----
// Array.from(text).length counts code points, giving emoji the correct count.
// Multi-code-point emoji can still count as more than one.
