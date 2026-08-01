/* =============================================================
   03-Operators / 04-logical-and-others / Q15
   ============================================================= */

// ---- QUESTION ----
// What do ~ (NOT), << (left shift), >> (right shift) and >>> (unsigned right
// shift) do?

// ---- EXPLANATION ----
// ~ flips every bit of the 32-bit integer, which is mathematically equal to
// -(value + 1) - so ~5 is -6 and ~-1 is 0.
// << shifts bits left and fills with zeros, which multiplies by 2 per shifted
// position as long as the result stays in range.
// >> shifts bits right and fills with COPIES of the sign bit, preserving the
// sign - it divides by 2 per position, rounding toward negative infinity.
// >>> also shifts right but always fills with zeros, so it treats the number as
// UNSIGNED - a negative number becomes a large positive one.

// ---- CODE ----
console.log("~5   :", ~5, " (same as -(5+1))");
console.log("~-1  :", ~-1);
console.log("~0   :", ~0);

console.log("3 << 2  :", 3 << 2, " (3 * 4)");
console.log("1 << 4  :", 1 << 4, " (1 * 16)");

console.log("16 >> 2 :", 16 >> 2, " (16 / 4)");
console.log("-8 >> 1 :", -8 >> 1, " (sign preserved)");

console.log("-1 >> 0  :", -1 >> 0, " (sign-preserving, stays negative)");
console.log("-1 >>> 0 :", -1 >>> 0, " (unsigned, becomes a large positive number)");

// ---- OUTPUT ----
// ~5   : -6  (same as -(5+1))
// ~-1  : 0
// ~0   : -1
// 3 << 2  : 12  (3 * 4)
// 1 << 4  : 16  (1 * 16)
// 16 >> 2 : 4  (16 / 4)
// -8 >> 1 : -4  (sign preserved)
// -1 >> 0  : -1  (sign-preserving, stays negative)
// -1 >>> 0 : 4294967295  (unsigned, becomes a large positive number)

// ---- ANSWER ----
// ~ flips all bits (equal to -(value+1)), << and >> shift while preserving
// sign, and >>> shifts filling with zeros so negatives become large positives.
