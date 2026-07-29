/* =============================================================
   06-Functions / 04-scope-and-closure / Q09
   ============================================================= */

// ---- QUESTION ----
// What value does a var variable hold if you read it before the line where it is assigned?

// ---- EXPLANATION ----
// var hoisting means the declaration moves to the top of the scope, but the assignment does not.
// So before the assignment line, the variable already exists, holding undefined - no error occurs.
// This is silent, so the bug is hard to catch - instead of crashing, the code just works with undefined.
// Common bug: calling .length or .toUpperCase() on undefined and getting "cannot read properties of undefined".
// Fix: use let/const, then using it early gets caught as an error immediately.

// ---- CODE ----
console.log("before assignment, userAge ->", userAge);
var userAge = 25;
console.log("after assignment, userAge ->", userAge);

function greetUser() {
  console.log("inside function before assignment, greetingText ->", greetingText);
  var greetingText = "Hello Soumya";
  console.log("inside function after assignment, greetingText ->", greetingText);
}

greetUser();

function brokenUsage() {
  try {
    console.log(cityName.toUpperCase());
  } catch (error) {
    console.log("using hoisted undefined ->", error.message);
  }
  var cityName = "Kolkata";
}

brokenUsage();

// ---- OUTPUT ----
// before assignment, userAge -> undefined
// after assignment, userAge -> 25
// inside function before assignment, greetingText -> undefined
// inside function after assignment, greetingText -> Hello Soumya
// using hoisted undefined -> Cannot read properties of undefined (reading 'toUpperCase')

// ---- ANSWER ----
// var's declaration is hoisted but not its value, so reading it early gives undefined - not an error, so the bug stays hidden.
