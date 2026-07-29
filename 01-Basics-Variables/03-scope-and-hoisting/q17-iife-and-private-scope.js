/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q17
   ============================================================= */

// ---- QUESTION ----
// What is an IIFE and what problem did it solve?

// ---- EXPLANATION ----
// An Immediately Invoked Function Expression is a function that is defined and
// called on the spot: (function () { ... })().
// Before ES6 there was no block scope, so wrapping code in an IIFE was the only
// way to keep variables private and off the global object.
// Today a plain block with let/const, or a module, does the same job - but you
// will still meet IIFEs in older code.

// ---- CODE ----
(function () {
  const privateToken = "abc123";
  console.log("inside the IIFE:", privateToken);
})();

try {
  console.log(privateToken);
} catch (error) {
  console.log("outside the IIFE:", error.constructor.name);
}

// Modern equivalent:
{
  const privateToken = "xyz789";
  console.log("inside a plain block:", privateToken);
}

// ---- OUTPUT ----
// inside the IIFE: abc123
// outside the IIFE: ReferenceError
// inside a plain block: xyz789

// ---- ANSWER ----
// A function defined and called immediately, used before ES6 to create private
// scope; blocks and modules replace it now.
