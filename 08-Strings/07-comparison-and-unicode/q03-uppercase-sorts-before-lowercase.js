/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q03
   ============================================================= */

// ---- QUESTION ----
// Why is "Zebra" < "apple" true even though Z comes after a in the alphabet?

// ---- BEKKHA (Bangla) ----
// ASCII table-e uppercase A-Z hocche 65-90, ar lowercase a-z hocche 97-122.
// Mane sob uppercase letter-er code point sob lowercase-er cheye chhoto.
// Tai "Zebra" (Z = 90) chhoto hoy "apple" (a = 97) theke.
// Ei trap-e user name list sort korle capital-wala name age chole ashe.

// ---- CODE ----
const capitalWord = "Zebra";
const smallWord = "apple";
console.log("Zebra < apple ->", capitalWord < smallWord);
console.log("code of Z ->", capitalWord.charCodeAt(0));
console.log("code of a ->", smallWord.charCodeAt(0));

console.log("range check -> A =", "A".charCodeAt(0), ", Z =", "Z".charCodeAt(0));
console.log("range check -> a =", "a".charCodeAt(0), ", z =", "z".charCodeAt(0));

// ---- OUTPUT ----
// Zebra < apple -> true
// code of Z -> 90
// code of a -> 97
// range check -> A = 65 , Z = 90
// range check -> a = 97 , z = 122

// ---- UTTOR (short answer) ----
// Uppercase code point (65-90) lowercase (97-122) theke chhoto.
// Tai "Zebra" < "apple" true hoy.
