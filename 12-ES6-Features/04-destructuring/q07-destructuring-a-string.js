/* =============================================================
   12-ES6-Features / 04-destructuring / Q07
   ============================================================= */

// ---- QUESTION ----
// Why can you use an array pattern on a string, and what does each binding
// receive?

// ---- EXPLANATION ----
// Array destructuring does not require an array - it requires an iterable, and
// strings are iterable, so a string can feed an array pattern directly.
// Each binding receives one character as a one-character string; holes, defaults
// and rest elements all behave exactly as they do with arrays.
// This is handy for pulling a prefix off a short code without calling charAt or
// slice.
// The trap is that string iteration walks code points, not UTF-16 units, so the
// character count from destructuring can differ from the .length property.

// ---- CODE ----
const productCode = "AB7";
const [firstChar, secondChar, thirdChar] = productCode;
console.log("characters:", firstChar, secondChar, thirdChar);
console.log("each piece is a string:", typeof firstChar, firstChar.length);

const [initial, ...remainingLetters] = "Ravi";
console.log("initial:", initial);
console.log("remaining letters:", remainingLetters);
console.log("rejoined:", initial + remainingLetters.join(""));

// defaults still apply when the string is too short
const [onlyChar, missingChar = "-"] = "X";
console.log("short string:", onlyChar, missingChar);

// length counts UTF-16 units, destructuring counts code points
const musicalSign = "𝄞";
const [singleCodePoint, secondUnit] = musicalSign;
console.log("string .length:", musicalSign.length);
console.log("code points found:", [...musicalSign].length);
console.log("first code point value:", singleCodePoint.codePointAt(0));
console.log("second binding:", secondUnit);

// ---- OUTPUT ----
// characters: A B 7
// each piece is a string: string 1
// initial: R
// remaining letters: [ 'a', 'v', 'i' ]
// rejoined: Ravi
// short string: X -
// string .length: 2
// code points found: 1
// first code point value: 119070
// second binding: undefined

// ---- ANSWER ----
// Strings are iterable, so an array pattern splits one into single-character
// strings - but it splits by code point, which can disagree with .length.
