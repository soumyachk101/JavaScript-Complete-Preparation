/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q16
   ============================================================= */

// ---- QUESTION ----
// Why can two identical-looking accented strings fail ===, and how does normalize() fix it?

// ---- EXPLANATION ----
// The same accented letter can be stored two ways: in NFC as a single code
// point, or in NFD as a base letter plus a separate combining accent mark.
// They look identical, but the code units differ — so === gives false.
// Solution: normalize both to the same form with normalize("NFC") before comparing.
// This mismatch is very common with Mac keyboards or copy-pasted text.

// ---- CODE ----
// NFC -> accented e is ONE code point
const composedCafe = "caf\u00E9";
// NFD -> plain e PLUS a separate combining accent code point
const decomposedCafe = "cafe\u0301";

console.log("composed  ->", composedCafe, "| length ->", composedCafe.length);
console.log("decomposed ->", decomposedCafe, "| length ->", decomposedCafe.length);
console.log("direct === ->", composedCafe === decomposedCafe);

console.log("after NFC on both ->", composedCafe.normalize("NFC") === decomposedCafe.normalize("NFC"));
console.log("after NFD on both ->", composedCafe.normalize("NFD") === decomposedCafe.normalize("NFD"));

console.log("NFD length of composed ->", composedCafe.normalize("NFD").length);
console.log("NFC length of decomposed ->", decomposedCafe.normalize("NFC").length);

// ---- OUTPUT ----
// composed  -> café | length -> 4
// decomposed -> café | length -> 5
// direct === -> false
// after NFC on both -> true
// after NFD on both -> true
// NFD length of composed -> 5
// NFC length of decomposed -> 4

// ---- ANSWER ----
// Even if they look the same, NFC and NFD have different code units, so === is false.
// Apply .normalize("NFC") to both before comparing.
