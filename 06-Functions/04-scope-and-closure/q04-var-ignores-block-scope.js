/* =============================================================
   06-Functions / 04-scope-and-closure / Q04
   ============================================================= */

// ---- QUESTION ----
// Why does a variable declared with var leak out of an if block or a for loop, while let does not?

// ---- EXPLANATION ----
// var doesn't follow block scope, it only follows function scope (or module/global scope).
// So declaring var inside an if block or a for loop still makes it available across the whole function.
// let is block scoped, so declaring let in the same place gives a ReferenceError outside.
// Common bug: after a for (var index...) loop, index keeps its final value (the
// loop limit), and that var accidentally overwrites an outer variable with the
// same name - silent data corruption.
// Solution: use let/const everywhere, forget var.

// ---- CODE ----
if (true) {
  var userRole = "admin";
  let userName = "Soumya";
  console.log("inside if, userRole ->", userRole);
  console.log("inside if, userName ->", userName);
}

console.log("after if, var userRole ->", userRole);
try {
  console.log(userName);
} catch (error) {
  console.log("after if, let userName ->", error.message);
}

for (var loopCounter = 0; loopCounter < 3; loopCounter++) {
  // loop body
}
console.log("after loop, var loopCounter ->", loopCounter);

var selectedCity = "Kolkata";
if (true) {
  var selectedCity = "Delhi";
}
console.log("var overwrote the outer one, selectedCity ->", selectedCity);

let selectedFood = "Biryani";
if (true) {
  let selectedFood = "Fish Curry";
  console.log("inner let block value ->", selectedFood);
}
console.log("outer let is safe, selectedFood ->", selectedFood);

// ---- OUTPUT ----
// inside if, userRole -> admin
// inside if, userName -> Soumya
// after if, var userRole -> admin
// after if, let userName -> userName is not defined
// after loop, var loopCounter -> 3
// var overwrote the outer one, selectedCity -> Delhi
// inner let block value -> Fish Curry
// outer let is safe, selectedFood -> Biryani

// ---- ANSWER ----
// var doesn't follow block scope, so it leaks out of the block and overwrites the outer variable.
// let/const stay trapped in the block, so they keep others safe.
