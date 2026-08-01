/* =============================================================
   03-Operators / 04-logical-and-others / Q16
   ============================================================= */

// ---- QUESTION ----
// What does the ~~value trick do, and what is its 32-bit limitation?

// ---- EXPLANATION ----
// ~~value applies ~ twice: the first ~ converts value to a 32-bit signed integer
// and flips its bits, the second ~ flips them back - the net effect is simply
// truncating the fractional part toward zero, like Math.trunc().
// It is a few characters shorter than Math.trunc(value) and was historically
// seen as faster, though modern engines make that difference negligible.
// The trap is that every bitwise operator works on a 32-bit signed integer, so
// ~~ silently wraps around outside the range roughly -2^31 to 2^31-1, giving a
// wrong answer instead of an error for large numbers.

// ---- CODE ----
console.log("~~4.7  :", ~~4.7, " vs Math.trunc:", Math.trunc(4.7));
console.log("~~-4.7 :", ~~-4.7, " vs Math.trunc:", Math.trunc(-4.7));
console.log("~~'42' :", ~~"42", " (also coerces strings)");

// Within the safe 32-bit range it behaves correctly.
console.log("~~2147483647 :", ~~2147483647, " (2^31 - 1, still correct)");

// Outside the 32-bit range it silently wraps - the known ceiling of this trick.
console.log("~~2147483648 :", ~~2147483648, " (wraps to negative, WRONG)");
console.log("Math.trunc(2147483648):", Math.trunc(2147483648), " (still correct)");

// ---- OUTPUT ----
// ~~4.7  : 4  vs Math.trunc: 4
// ~~-4.7 : -4  vs Math.trunc: -4
// ~~'42' : 42  (also coerces strings)
// ~~2147483647 : 2147483647  (2^31 - 1, still correct)
// ~~2147483648 : -2147483648  (wraps to negative, WRONG)
// Math.trunc(2147483648): 2147483648  (still correct)

// ---- ANSWER ----
// ~~value truncates toward zero like Math.trunc, but because it operates on a
// 32-bit signed integer it silently wraps for values outside about +/-2^31.
