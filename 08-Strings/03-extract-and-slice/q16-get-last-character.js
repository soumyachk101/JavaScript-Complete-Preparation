/* =============================================================
   08-Strings / 03-extract-and-slice / Q16
   ============================================================= */

// ---- QUESTION ----
// What are three ways to get the last character of a string, and which one
// is cleanest?

// ---- BEKKHA (Bangla) ----
// Tin rokom: text[text.length - 1], text.slice(-1), text.at(-1).
// Tinta-i ek-i character dey, kintu at(-1) shob theke porishkar ar length
// niye hisheb korte hoy na - tai off-by-one bug-er chance kome.
// Faka string-e at(-1) undefined dey ar slice(-1) faka string dey.

// ---- CODE ----
const wordToCheck = "javascript";

console.log("length - 1 style ->", wordToCheck[wordToCheck.length - 1]);
console.log("slice(-1) style ->", wordToCheck.slice(-1));
console.log("at(-1) style ->", wordToCheck.at(-1));
console.log("faka string-e at(-1) ->", "".at(-1));

// ---- OUTPUT ----
// length - 1 style -> t
// slice(-1) style -> t
// at(-1) style -> t
// faka string-e at(-1) -> undefined

// ---- UTTOR (short answer) ----
// at(-1) shob theke porishkar; slice(-1) o kaj kore.
