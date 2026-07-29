/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q07
   ============================================================= */

// ---- QUESTION ----
// What error do you get when you try to assign a new value to a const variable?

// ---- BEKKHA (Bangla) ----
// const-e notun value dile TypeError ase -- "Assignment to constant variable".
// Eta runtime error, tai try/catch diye dhora jay.
// Mone rakho: const value-take lock kore na, NAAM ar value-r JORA-take lock
// kore. Ei parthokya-ta porer question-e kaje lagbe.

// ---- CODE ----
const apiBaseUrl = "https://api.example.com";
console.log("Original apiBaseUrl:", apiBaseUrl);

try {
  apiBaseUrl = "https://api.other.com";
} catch (thrownError) {
  console.log("Reassigning const threw:", thrownError.name);
  console.log("message:", thrownError.message);
}

console.log("Value is unchanged:", apiBaseUrl);

let mutableBaseUrl = "https://api.example.com";
mutableBaseUrl = "https://api.other.com";
console.log("A let variable changed happily:", mutableBaseUrl);

// ---- OUTPUT ----
// Original apiBaseUrl: https://api.example.com
// Reassigning const threw: TypeError
// message: Assignment to constant variable.
// Value is unchanged: https://api.example.com
// A let variable changed happily: https://api.other.com

// ---- UTTOR (short answer) ----
// const-e reassign korle TypeError "Assignment to constant variable" ase.
