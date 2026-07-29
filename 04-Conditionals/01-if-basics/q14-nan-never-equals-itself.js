/* =============================================================
   04-Conditionals / 01-if-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// Why does `if (parsedAge === NaN)` never run, and what is the correct way
// to check whether a value is NaN?

// ---- BEKKHA (Bangla) ----
// NaN mane "Not a Number" - jemon Number("abc") korle ei value ashe.
// NaN i ek matro value ja nijer sathe-o soman noy: NaN === NaN false.
// Tai === NaN diye check korle condition kokhono true hobe na.
// Correct way: Number.isNaN(value). Ba purono trick: value !== value.
// Purono global isNaN() edao, karon seta age coercion kore - isNaN("abc") true dey.

// ---- CODE ----
const userInput = "abc";
const parsedAge = Number(userInput);

console.log("parsedAge =", parsedAge);
console.log("parsedAge === NaN ->", parsedAge === NaN);
console.log("parsedAge !== parsedAge ->", parsedAge !== parsedAge);
console.log("Number.isNaN(parsedAge) ->", Number.isNaN(parsedAge));

if (parsedAge === NaN) {
  console.log("Ei line kokhono chhapbe na");
}

if (Number.isNaN(parsedAge)) {
  console.log("Correct check -> input ta number-e convert hoy ni");
}

const validAge = Number("25");
console.log("validAge =", validAge);

if (!Number.isNaN(validAge)) {
  console.log("validAge thik ache, hisheb korte paro");
}

// ---- OUTPUT ----
// parsedAge = NaN
// parsedAge === NaN -> false
// parsedAge !== parsedAge -> true
// Number.isNaN(parsedAge) -> true
// Correct check -> input ta number-e convert hoy ni
// validAge = 25
// validAge thik ache, hisheb korte paro

// ---- UTTOR (short answer) ----
// NaN === NaN false, tai === diye NaN check kora jay na.
// Number.isNaN(value) use koro, global isNaN() noy.
