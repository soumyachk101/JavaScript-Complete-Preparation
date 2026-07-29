/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q07
   ============================================================= */

// ---- QUESTION ----
// What error do you get when you try to assign a new value to a const variable?

// ---- EXPLANATION ----
// Assigning a new value to a const gives a TypeError -- "Assignment to
// constant variable". This is a runtime error, so try/catch can catch it.
// Remember: const doesn't lock the value, it locks the PAIRING of NAME and
// value. This distinction will matter in the next question.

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

// ---- ANSWER ----
// Reassigning a const gives a TypeError "Assignment to constant variable".
