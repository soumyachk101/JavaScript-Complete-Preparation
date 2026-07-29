/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q16
   ============================================================= */

// ---- QUESTION ----
// Why can two identical-looking accented strings fail ===, and how does normalize() fix it?

// ---- BEKKHA (Bangla) ----
// Ek-i accented letter dui bhabe store hote pare: NFC-te ek single code point,
// ar NFD-te base letter + alada combining accent mark.
// Dekhte ek rokom, kintu code unit alada - tai === false dey.
// Solution: dutokei ek form-e normalize("NFC") kore tarpor compare kora.
// Mac keyboard ba copy-paste text-e ei mismatch khub common.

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

// ---- UTTOR (short answer) ----
// Same dekhte hoileo NFC ar NFD-r code unit alada, tai === false.
// Compare-er age dutokei .normalize("NFC") kore nao.
