/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you count the visible characters of a string that contains emoji?

// ---- BEKKHA (Bangla) ----
// Array.from(text).length string iterator use kore, tai surrogate pair
// ek character hisebe gone hoy - .length-er cheye onek beshi accurate.
// Tobe eta code point gone, grapheme noy: flag ba skin-tone emoji
// (multiple code point jora) tokhono 2 ba beshi count hote pare.
// Simple emoji-r jonno eta-i practical solution.

// ---- CODE ----
const captionText = "ok\u{1F44D}\u{1F600}";
console.log("caption ->", captionText);

console.log(".length (code units) ->", captionText.length);
console.log("Array.from length (code points) ->", Array.from(captionText).length);
console.log("spread length (same thing) ->", [...captionText].length);

console.log("each visible char ->", Array.from(captionText).join(" | "));

const flagEmoji = "\u{1F1EE}\u{1F1F3}";
console.log("flag Array.from length ->", Array.from(flagEmoji).length, "-> grapheme noy, code point");

// ---- OUTPUT ----
// caption -> ok👍😀
// .length (code units) -> 6
// Array.from length (code points) -> 4
// spread length (same thing) -> 4
// each visible char -> o | k | 👍 | 😀
// flag Array.from length -> 2 -> grapheme noy, code point

// ---- UTTOR (short answer) ----
// Array.from(text).length code point gone, tai emoji thik count hoy.
// Multi-code-point emoji-te tokhono beshi count ashte pare.
