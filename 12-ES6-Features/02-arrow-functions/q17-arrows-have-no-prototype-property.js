/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q17
   ============================================================= */

// ---- QUESTION ----
// Why does an arrow function have no prototype property while a normal function
// does?

// ---- EXPLANATION ----
// Every normal function is a potential constructor, so JavaScript gives it a
// prototype object that instances created with new will inherit from.
// An arrow can never be used with new, so that object would be dead weight and
// the language simply does not create it - fn.prototype is undefined.
// Arrows still inherit from Function.prototype, so call, apply, bind and length
// all exist; only the constructor-related prototype property is missing.
// The trap: code that does SomeFunction.prototype.helper = ... crashes with a
// TypeError the moment SomeFunction becomes an arrow.

// ---- CODE ----
function normalFunction() {}
const arrowFunction = () => {};

console.log("normal has prototype?", typeof normalFunction.prototype);
console.log("arrow has prototype? ", typeof arrowFunction.prototype);
console.log("arrow is a function? ", typeof arrowFunction);
console.log("arrow has call/bind?  ", typeof arrowFunction.call, typeof arrowFunction.bind);

try {
  arrowFunction.prototype.describe = () => "never reached";
} catch (error) {
  console.log("adding to arrow prototype ->", error.constructor.name);
}

normalFunction.prototype.describe = () => "added to a normal function";
console.log("normal prototype method:", normalFunction.prototype.describe());

// ---- OUTPUT ----
// normal has prototype? object
// arrow has prototype?  undefined
// arrow is a function?  function
// arrow has call/bind?   function function
// adding to arrow prototype -> TypeError
// normal prototype method: added to a normal function

// ---- ANSWER ----
// Arrows cannot be constructors, so they get no prototype object; only normal
// functions and classes have one.
