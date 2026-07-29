/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q11
   ============================================================= */

// ---- QUESTION ----
// For an emoji, how does codePointAt(0) differ from charCodeAt(0)?

// ---- BEKKHA (Bangla) ----
// Emoji-r moto character BMP-r baire thake, tai UTF-16-e duita code unit
// (surrogate pair) diye lekha hoy. charCodeAt sudhu prothom half dey -
// seta alone kono valid character noy.
// codePointAt duita half jog kore pura real code point dey.
// Tai emoji nia kaj korle sob somoy codePointAt use korbe.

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

// ---- UTTOR (short answer) ----
// charCodeAt surrogate pair-er sudhu prothom half dey.
// codePointAt pura code point dey - emoji-r jonno oitai thik.
