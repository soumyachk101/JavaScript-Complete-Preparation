/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you build a string back from number codes, and when does fromCharCode fail?

// ---- EXPLANATION ----
// String.fromCharCode() builds a character from a code unit — for values
// above 65535, it doesn't work correctly and gives the wrong character.
// String.fromCodePoint() supports full code points, so emoji come out correctly.
// Both are static methods — you cannot call them on a string instance.
// Passing an invalid code point makes fromCodePoint throw a RangeError.

// ---- CODE ----
console.log("fromCharCode(72, 105) ->", String.fromCharCode(72, 105));
console.log("fromCodePoint(72, 105) ->", String.fromCodePoint(72, 105));

const emojiCodePoint = 0x1f600;
console.log("fromCodePoint(0x1F600) ->", String.fromCodePoint(emojiCodePoint));
console.log("fromCharCode(0x1F600) length ->", String.fromCharCode(emojiCodePoint).length);
console.log("fromCharCode gave code ->", String.fromCharCode(emojiCodePoint).charCodeAt(0));

try {
  String.fromCodePoint(1.5);
} catch (rangeError) {
  console.log("invalid code point ->", rangeError.name);
}

// ---- OUTPUT ----
// fromCharCode(72, 105) -> Hi
// fromCodePoint(72, 105) -> Hi
// fromCodePoint(0x1F600) -> 😀
// fromCharCode(0x1F600) length -> 1
// fromCharCode gave code -> 62976
// invalid code point -> RangeError

// ---- ANSWER ----
// fromCharCode only works for code units in the 0-65535 range.
// For emoji or larger code points, you need String.fromCodePoint().
