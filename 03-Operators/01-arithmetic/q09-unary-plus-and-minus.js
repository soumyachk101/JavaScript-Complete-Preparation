/* =============================================================
   03-Operators / 01-arithmetic / Q09
   ============================================================= */

// ---- QUESTION ----
// What do the unary + and unary - operators do to non-number values?

// ---- EXPLANATION ----
// Unary + converts its single operand to a number - it is the shortest possible
// Number() call. Unary - does the same conversion and then negates.
// Empty strings and whitespace convert to 0, which is why +"" is 0 and not NaN;
// this is the classic trap when validating form input.
// Anything unparseable becomes NaN, and true/false become 1/0.
// Prefer Number() in real code: it reads as a conversion instead of arithmetic.

// ---- CODE ----
const valuesToConvert = ["42", "3.5", "", "   ", "abc", true, false, null, undefined, []];

for (const currentValue of valuesToConvert) {
  console.log(
    String(JSON.stringify(currentValue)).padEnd(11),
    "-> unary + :", String(+currentValue).padEnd(6),
    "| unary - :", String(-currentValue).padEnd(6),
    "| Number() :", Number(currentValue)
  );
}

// Common real use: a form field arrives as a string.
const rawQuantityFromForm = "3";
console.log("string + 1 :", rawQuantityFromForm + 1);
console.log("unary + fix:", +rawQuantityFromForm + 1);

// ---- OUTPUT ----
// "42"        -> unary + : 42     | unary - : -42    | Number() : 42
// "3.5"       -> unary + : 3.5    | unary - : -3.5   | Number() : 3.5
// ""          -> unary + : 0      | unary - : 0      | Number() : 0
// "   "       -> unary + : 0      | unary - : 0      | Number() : 0
// "abc"       -> unary + : NaN    | unary - : NaN    | Number() : NaN
// true        -> unary + : 1      | unary - : -1     | Number() : 1
// false       -> unary + : 0      | unary - : 0      | Number() : 0
// null        -> unary + : 0      | unary - : 0      | Number() : 0
// undefined   -> unary + : NaN    | unary - : NaN    | Number() : NaN
// []          -> unary + : 0      | unary - : 0      | Number() : 0
// string + 1 : 31
// unary + fix: 4

// ---- ANSWER ----
// Unary + is a compact Number() conversion and unary - negates the converted
// value; empty strings become 0, junk becomes NaN.
