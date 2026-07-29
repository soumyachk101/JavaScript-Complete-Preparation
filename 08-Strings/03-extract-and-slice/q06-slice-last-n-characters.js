/* =============================================================
   08-Strings / 03-extract-and-slice / Q06
   ============================================================= */

// ---- QUESTION ----
// How can you safely take the last N characters of a string even if the
// string is shorter than N?

// ---- BEKKHA (Bangla) ----
// slice(-n) chhoto string-eo crash kore na - jotota ache totota-i dey.
// Kintu slice(length - n) likhle length - n negative hoye jete pare ebong
// tokhon o shesh theke ginti shuru hoy, mane bhul jaygay pouchay.
// Tai last N character-er jonno slice(-n) hocche safe choice.

// ---- CODE ----
const longCardNumber = "4539123412341234";
const shortText = "abc";

console.log("long slice(-4) ->", longCardNumber.slice(-4));
console.log("short slice(-4) ->", shortText.slice(-4), "(crash kore ni)");
console.log("short length ->", shortText.length);

// ---- OUTPUT ----
// long slice(-4) -> 1234
// short slice(-4) -> abc (crash kore ni)
// short length -> 3

// ---- UTTOR (short answer) ----
// Last N character-er jonno slice(-n) use koro, chhoto string-eo safe.
