/* =============================================================
   03-Operators / 03-comparison / Q02
   ============================================================= */

// ---- QUESTION ----
// How do the relational operators > < >= <= behave?

// ---- EXPLANATION ----
// They always return a boolean, never the compared value.
// If BOTH operands are strings they are compared character by character;
// otherwise both are converted to numbers first.
// That means "10" > 9 is true (string converted to 10) while "10" > "9" is false
// (string comparison, "1" comes before "9").
// Any comparison involving NaN is false, including NaN <= NaN.

// ---- CODE ----
console.log("5 > 3      :", 5 > 3);
console.log("5 >= 5     :", 5 >= 5);
console.log("2 < -1     :", 2 < -1);
console.log("typeof (5 > 3):", typeof (5 > 3));

// Mixed types convert to numbers.
console.log('"10" > 9   :', "10" > 9);
console.log('"10" > "9" :', "10" > "9");
console.log("true > 0   :", true > 0);
console.log('" 7 " > 6  :', " 7 " > 6);

// NaN makes every relational comparison false.
console.log("NaN > 1    :", NaN > 1);
console.log("NaN < 1    :", NaN < 1);
console.log("NaN <= NaN :", NaN <= NaN);

// A practical age check on unvalidated input.
const ageFromForm = "20";
console.log("age >= 18 (string) :", ageFromForm >= 18);
console.log("age >= 18 (number) :", Number(ageFromForm) >= 18);

// ---- OUTPUT ----
// 5 > 3      : true
// 5 >= 5     : true
// 2 < -1     : false
// typeof (5 > 3): boolean
// "10" > 9   : true
// "10" > "9" : false
// true > 0   : true
// " 7 " > 6  : true
// NaN > 1    : false
// NaN < 1    : false
// NaN <= NaN : false
// age >= 18 (string) : true
// age >= 18 (number) : true

// ---- ANSWER ----
// Relational operators return booleans and compare as strings only when both
// sides are strings, otherwise as numbers.
