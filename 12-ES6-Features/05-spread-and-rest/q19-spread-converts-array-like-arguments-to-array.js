/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q19
   ============================================================= */

// ---- QUESTION ----
// How does spread convert an iterable or array-like value into a real array,
// demonstrated with [...arguments] inside a regular function?

// ---- EXPLANATION ----
// Spread works on anything iterable, and the arguments object is iterable
// (even though it is not a real array), so [...arguments] inside a regular
// function collects it into a genuine array with full array methods. This
// was the pre-rest-parameter trick for getting a real array of a function's
// arguments. A rest parameter (...args in the signature) gets you the same
// real array more directly, without needing arguments at all.

// ---- CODE ----
function demoWithArgumentsSpread() {
  const argsArray = [...arguments];
  console.log("Array.isArray(argsArray)?", Array.isArray(argsArray));
  return argsArray.map((value) => value * 2);
}

function demoWithRestParameter(...argsArray) {
  console.log("Array.isArray(argsArray)?", Array.isArray(argsArray));
  return argsArray.map((value) => value * 2);
}

console.log("via [...arguments]:", demoWithArgumentsSpread(1, 2, 3));
console.log("via rest parameter:", demoWithRestParameter(1, 2, 3));

// ---- OUTPUT ----
// Array.isArray(argsArray)? true
// via [...arguments]: [ 2, 4, 6 ]
// Array.isArray(argsArray)? true
// via rest parameter: [ 2, 4, 6 ]

// ---- ANSWER ----
// [...arguments] turns the array-like arguments object into a real array by
// iterating it; a rest parameter achieves the same real array more directly.
