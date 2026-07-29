/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q03
   ============================================================= */

// ---- QUESTION ----
// Why is "Zebra" < "apple" true even though Z comes after a in the alphabet?

// ---- EXPLANATION ----
// In the ASCII table, uppercase A-Z is 65-90, and lowercase a-z is 97-122.
// That means every uppercase letter's code point is smaller than every lowercase one's.
// So "Zebra" (Z = 90) is smaller than "apple" (a = 97).
// This trap causes capitalized names to sort before others when sorting a user name list.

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

// ---- ANSWER ----
// Uppercase code points (65-90) are smaller than lowercase ones (97-122).
// That's why "Zebra" < "apple" is true.
