/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you build a string back from number codes, and when does fromCharCode fail?

// ---- BEKKHA (Bangla) ----
// String.fromCharCode() code unit theke character banay - 65535-er upor
// value dile eta thik kaj kore na, wrong character ashe.
// String.fromCodePoint() full code point support kore, tai emoji thik ashe.
// Duita-i static method, string instance-e call kora jay na.
// Invalid code point dile fromCodePoint RangeError throw kore.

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

// ---- UTTOR (short answer) ----
// fromCharCode sudhu 0-65535 code unit-e kaj kore.
// Emoji ba boro code point-er jonno String.fromCodePoint() lagbe.
