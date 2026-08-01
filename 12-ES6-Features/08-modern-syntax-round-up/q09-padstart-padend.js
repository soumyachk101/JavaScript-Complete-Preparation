/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you format a string to a fixed width by padding it with a
// repeating character on the left or right?

// ---- EXPLANATION ----
// `padStart(targetLength, padString)` pads the beginning of a string until
// it reaches `targetLength`, and `padEnd` pads the end. A common use is
// zero-padding numbers turned into strings, e.g. formatting "5" as "05".
// If the string is already at or beyond `targetLength`, padding does
// nothing. Trap: these operate on strings, so numbers must be converted
// with `String()` or template literals first.

// ---- CODE ----
const singleDigitMinutes = "5";
console.log("padStart(2, '0') ->", singleDigitMinutes.padStart(2, "0"));

const itemLabel = "Item";
console.log(`padEnd(10, '.') -> "${itemLabel.padEnd(10, ".")}"`);

const invoiceNumber = String(42).padStart(6, "0");
console.log("zero-padded invoice number ->", invoiceNumber);

const alreadyLongEnough = "hello";
console.log("no-op when already long enough ->", alreadyLongEnough.padStart(3, "*"));

// ---- OUTPUT ----
// padStart(2, '0') -> 05
// padEnd(10, '.') -> "Item......"
// zero-padded invoice number -> 000042
// no-op when already long enough -> hello

// ---- ANSWER ----
// `padStart`/`padEnd` grow a string to a fixed length by repeating a pad
// character on the left or right, commonly used for zero-padding numbers.
