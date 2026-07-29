/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q13
   ============================================================= */

// ---- QUESTION ----
// Can you declare several variables in a single statement, and should you?

// ---- EXPLANATION ----
// Yes, separate them with commas: let a = 1, b = 2;
// It works, but it hurts readability once the values get longer, and a missing
// comma turns the next line into a silent global in non-strict code.
// One declaration per line is the common house style.

// ---- CODE ----
let firstName = "Soumya", lastName = "Chakraborty", age = 25;

console.log("Packed on one line:", firstName, lastName, age);

// Preferred style:
const cityName = "Kolkata";
const countryName = "India";
const pinCode = 700001;

console.log("One per line:", cityName, countryName, pinCode);

// ---- OUTPUT ----
// Packed on one line: Soumya Chakraborty 25
// One per line: Kolkata India 700001

// ---- ANSWER ----
// Yes, using commas - but one declaration per line reads better and is safer.
