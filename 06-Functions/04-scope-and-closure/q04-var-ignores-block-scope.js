/* =============================================================
   06-Functions / 04-scope-and-closure / Q04
   ============================================================= */

// ---- QUESTION ----
// Why does a variable declared with var leak out of an if block or a for loop, while let does not?

// ---- BEKKHA (Bangla) ----
// var block scope mane na, se shudhu function scope (ba module/global scope) mane.
// Tai if block ba for loop er bhitor var declare korleo se pura function e chole ashe.
// let block scoped, tai same jaygay let dile baire ReferenceError pao.
// Common bug: for (var index...) loop er por index er value 3 (loop limit) hoye thake, ar oi var accidentally
// bairer purano variable overwrite kore dey - silent data corruption.
// Solution: shob jaygay let/const use koro, var bhule jao.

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

// ---- UTTOR (short answer) ----
// var block scope mane na, tai block theke leak kore ar bairer variable overwrite kore.
// let/const block e atke thake, tai onnoder safe rakhe.
