/* =============================================================
   06-Functions / 04-scope-and-closure / Q09
   ============================================================= */

// ---- QUESTION ----
// What value does a var variable hold if you read it before the line where it is assigned?

// ---- BEKKHA (Bangla) ----
// var hoisting mane declaration ta scope er upore uthe jay, kintu assignment upore jay na.
// Tai assignment line er age variable ta exist kore, value thake undefined - error hoy na.
// Eta silent, tai bug dhora kothin - crash na kore just undefined niye kaj chole jay.
// Common bug: undefined er upor .length ba .toUpperCase() call kore "cannot read properties of undefined" pawa.
// Fix: let/const use koro, tahole age use korle sathe sathe error dhora pore.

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

// ---- UTTOR (short answer) ----
// var er declaration hoist hoy kintu value hoy na, tai age porle undefined pao - error noy, tai bug lukiye thake.
