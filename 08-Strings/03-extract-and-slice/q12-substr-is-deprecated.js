/* =============================================================
   08-Strings / 03-extract-and-slice / Q12
   ============================================================= */

// ---- QUESTION ----
// How does the deprecated substr(start, length) differ from slice, and why
// should you avoid it?

// ---- BEKKHA (Bangla) ----
// substr-er ditiyo argument END NOY, LENGTH - ei jaygatei bhul hoy.
// substr(2, 3) mane index 2 theke 3 TA character.
// Eta deprecated (legacy web compatibility-r jonno beche ache), notun code-e
// use kora uchit na. Slice diye ek-i kaj kora jay: slice(2, 2 + 3).

// ---- CODE ----
const alphabetText = "abcdefgh";

console.log("substr(2, 3) -> index 2 theke 3 ta ->", alphabetText.substr(2, 3));
console.log("slice(2, 5)  -> index 2 theke 5 age ->", alphabetText.slice(2, 5));
console.log("substr niyom -> slice(start, start + length) ->", alphabetText.slice(2, 2 + 3));

// ---- OUTPUT ----
// substr(2, 3) -> index 2 theke 3 ta -> cde
// slice(2, 5)  -> index 2 theke 5 age -> cde
// substr niyom -> slice(start, start + length) -> cde

// ---- UTTOR (short answer) ----
// substr-er 2nd argument length, ar eta deprecated - slice use koro.
