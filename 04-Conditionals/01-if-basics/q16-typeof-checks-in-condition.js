/* =============================================================
   04-Conditionals / 01-if-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you use `typeof` inside an `if` condition to check a value's type,
// and what are its two famous surprises?

// ---- EXPLANATION ----
// `typeof value` returns a STRING, such as "number", "string", "boolean".
// So you must compare it with a string: `typeof userAge === "number"`.
// Surprise 1: `typeof null === "object"` - this is an old JS bug that was
// never fixed.
// Surprise 2: `typeof []` is also "object", so `Array.isArray()` is needed
// to detect an array.
// Beginner trap: writing `typeof userAge === number` without quotes causes a ReferenceError.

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
  console.log("userAge is a number, calculations can be done");
}

if (typeof userName === "string") {
  console.log("userName is a string, toLowerCase() can be used");
}

if (typeof missingValue === "undefined") {
  console.log("missingValue hasn't been set yet");
}

if (Array.isArray(scoreList)) {
  console.log("To detect an array, use Array.isArray(), not typeof");
}

// ---- OUTPUT ----
// typeof userAge -> number
// typeof userName -> string
// typeof isActive -> boolean
// typeof missingValue -> undefined
// typeof null -> object
// typeof scoreList -> object
// userAge is a number, calculations can be done
// userName is a string, toLowerCase() can be used
// missingValue hasn't been set yet
// To detect an array, use Array.isArray(), not typeof

// ---- ANSWER ----
// typeof returns a string, so compare it with quotes: typeof x === "number".
// typeof null and typeof [] both give "object" - use Array.isArray() for arrays.
