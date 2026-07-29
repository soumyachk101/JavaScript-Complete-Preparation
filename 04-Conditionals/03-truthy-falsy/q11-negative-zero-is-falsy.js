/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q11
   ============================================================= */

// ---- QUESTION ----
// Are both `0` and `-0` falsy in JavaScript, and how can `-0` be told apart
// from `0` when `===` says they are equal?

// ---- BEKKHA (Bangla) ----
// JS-e -0 boleo ekta alada number ache (IEEE 754 floating point-er karone).
// 0 ar -0 dujon-i falsy, tai if-er bhitore kono fark nei.
// 0 === -0 -> true, tai normal comparison diye alada kora jay na.
// Object.is(0, -0) -> false, ei ek-matro shohoj upay alada dekhar.
// 1 / -0 -> -Infinity, eta diyeo dhora jay.
// Practical code-e ei fark kom-i lage, kintu interview-e ashe.

// ---- CODE ----
const positiveZero = 0;
const negativeZero = -0;

console.log("positiveZero =", positiveZero, "-> Boolean =", Boolean(positiveZero));
console.log("negativeZero =", negativeZero, "-> Boolean =", Boolean(negativeZero));

console.log("positiveZero === negativeZero ->", positiveZero === negativeZero);
console.log("Object.is(positiveZero, negativeZero) ->", Object.is(positiveZero, negativeZero));

console.log("1 / positiveZero =", 1 / positiveZero);
console.log("1 / negativeZero =", 1 / negativeZero);

if (!negativeZero) {
  console.log("-0 falsy -> ! diye true pelam");
}

// ---- OUTPUT ----
// positiveZero = 0 -> Boolean = false
// negativeZero = -0 -> Boolean = false
// positiveZero === negativeZero -> true
// Object.is(positiveZero, negativeZero) -> false
// 1 / positiveZero = Infinity
// 1 / negativeZero = -Infinity
// -0 falsy -> ! diye true pelam

// ---- UTTOR (short answer) ----
// 0 ar -0 dujon-i falsy ebong === diye soman.
// Alada korte Object.is(0, -0) (false dey) ba 1 / value use koro.
