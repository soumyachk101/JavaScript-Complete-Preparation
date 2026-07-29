/* =============================================================
   04-Conditionals / 01-if-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you use `typeof` inside an `if` condition to check a value's type,
// and what are its two famous surprises?

// ---- BEKKHA (Bangla) ----
// typeof value ekta STRING return kore, jemon "number", "string", "boolean".
// Tai compare korte hoy string-er sathe: typeof userAge === "number".
// Surprise 1: typeof null === "object" - eta JS-er purono bug, thik kora hoyni.
// Surprise 2: typeof [] o "object", tai array chinte Array.isArray() lage.
// Beginner trap: typeof userAge === number likhe fela - quote na dile ReferenceError.

// ---- CODE ----
const userAge = 25;
const userName = "Soumya";
const isActive = true;
let missingValue;
const scoreList = [10, 20];

console.log("typeof userAge ->", typeof userAge);
console.log("typeof userName ->", typeof userName);
console.log("typeof isActive ->", typeof isActive);
console.log("typeof missingValue ->", typeof missingValue);
console.log("typeof null ->", typeof null);
console.log("typeof scoreList ->", typeof scoreList);

if (typeof userAge === "number") {
  console.log("userAge ekta number, hisheb kora jabe");
}

if (typeof userName === "string") {
  console.log("userName ekta string, toLowerCase() kora jabe");
}

if (typeof missingValue === "undefined") {
  console.log("missingValue ekhono set kora hoyni");
}

if (Array.isArray(scoreList)) {
  console.log("Array chinte typeof noy, Array.isArray() lagbe");
}

// ---- OUTPUT ----
// typeof userAge -> number
// typeof userName -> string
// typeof isActive -> boolean
// typeof missingValue -> undefined
// typeof null -> object
// typeof scoreList -> object
// userAge ekta number, hisheb kora jabe
// userName ekta string, toLowerCase() kora jabe
// missingValue ekhono set kora hoyni
// Array chinte typeof noy, Array.isArray() lagbe

// ---- UTTOR (short answer) ----
// typeof string return kore, tai quote diye compare koro: typeof x === "number".
// typeof null ar typeof [] dutoi "object" dey - array-r jonno Array.isArray().
