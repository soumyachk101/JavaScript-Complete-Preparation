/* =============================================================
   06-Functions / 08-practice-problems / Q14
   ============================================================= */

// ---- QUESTION ----
// An object literal has one regular method and one arrow-function method, both
// reading `this.label`. What does each one print in a Node.js CommonJS file, and why?

// ---- EXPLANATION ----
// A regular function's `this` is decided when called -> `counterObject.regularMethod()`
// means `this === counterObject`, so label can be accessed.
// An arrow function has no own `this`, it borrows `this` from the outer scope
// where it was written. An object literal doesn't create a scope, so the
// module's top-level `this` (in CommonJS, `module.exports`, meaning `{}`) is what comes through.
// Common bug: writing an object method with an arrow -> `this.label` is always undefined.

// ---- CODE ----
const counterObject = {
  label: "counter",
  regularMethod: function () {
    return "regular this.label -> " + this.label;
  },
  arrowMethod: () => {
    return "arrow this.label -> " + this.label;
  },
};

console.log(counterObject.regularMethod());
console.log(counterObject.arrowMethod());
console.log("module top-level this ->", JSON.stringify(this));
console.log("this === module.exports ->", this === module.exports);

// ---- OUTPUT ----
// regular this.label -> counter
// arrow this.label -> undefined
// module top-level this -> {}
// this === module.exports -> true

// ---- ANSWER ----
// Writing an object method with an arrow means `this` doesn't point to the object, it points to the outer scope.
// Use a regular function or shorthand syntax for methods.
