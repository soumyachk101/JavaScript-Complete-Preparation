/* =============================================================
   07-Arrays / 01-array-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// Print typeof for an array, a plain object and a string, and show why typeof
// alone cannot tell you that a value is an array.

// ---- BEKKHA (Bangla) ----
// typeof operator array-er jonno "object" return kore, "array" noy.
// Karon JavaScript-e alada array primitive type nei - Array holo ekta special object
// jar prototype Array.prototype ebong jar length property nije nije update hoy.
// Trap: `if (typeof studentNames === "array")` kokhono true hobe na, eta silent bug.
// Array identify korte hole Array.isArray() lagbe (porer question-e dekhbo).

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

// ---- UTTOR (short answer) ----
// typeof array mane "object", karon array ekta special object.
// Tai typeof diye array check kora jay na.
