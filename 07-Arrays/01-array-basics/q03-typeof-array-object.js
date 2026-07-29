/* =============================================================
   07-Arrays / 01-array-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// Print typeof for an array, a plain object and a string, and show why typeof
// alone cannot tell you that a value is an array.

// ---- EXPLANATION ----
// The typeof operator returns "object" for arrays, not "array".
// This is because JavaScript has no separate primitive type for arrays - an Array is
// a special object whose prototype is Array.prototype and whose length property updates automatically.
// Trap: `if (typeof studentNames === "array")` will never be true - this is a silent bug.
// To properly identify an array you need Array.isArray() (covered in the next question).

// ---- CODE ----
const studentNames = ["Karim", "Nusrat"];
const studentProfile = { name: "Karim", roll: 12 };
const courseTitle = "JavaScript";

console.log("typeof studentNames ->", typeof studentNames);
console.log("typeof studentProfile ->", typeof studentProfile);
console.log("typeof courseTitle ->", typeof courseTitle);

console.log("wrong check result ->", typeof studentNames === "array");
console.log("array instanceof Array ->", studentNames instanceof Array);
console.log("array constructor name ->", studentNames.constructor.name);

// ---- OUTPUT ----
// typeof studentNames -> object
// typeof studentProfile -> object
// typeof courseTitle -> string
// wrong check result -> false
// array instanceof Array -> true
// array constructor name -> Array

// ---- ANSWER ----
// typeof an array is "object", because an array is a special object.
// So you cannot check for an array using typeof.
