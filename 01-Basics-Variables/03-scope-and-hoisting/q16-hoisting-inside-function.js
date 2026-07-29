/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q16
   ============================================================= */

// ---- QUESTION ----
// What does this function print, and why?
//   var city = "Kolkata";
//   function show() { console.log(city); var city = "Delhi"; }

// ---- EXPLANATION ----
// It prints undefined, not "Kolkata". The inner `var city` is hoisted to the
// top of the FUNCTION, so inside show() the name city refers to the local one
// from the very first line - and at that moment it has no value yet.
// The outer city is completely shadowed. With let you would get a
// ReferenceError instead, which makes the mistake obvious.

// ---- CODE ----
var cityName = "Kolkata";

function showCityWithVar() {
  console.log("  inside with var:", cityName);
  var cityName = "Delhi";
  console.log("  after assignment:", cityName);
}

showCityWithVar();
console.log("outer value untouched:", cityName);

// ---- OUTPUT ----
//   inside with var: undefined
//   after assignment: Delhi
// outer value untouched: Kolkata

// ---- ANSWER ----
// undefined - the inner var is hoisted to the top of the function and shadows
// the outer variable from line one.
