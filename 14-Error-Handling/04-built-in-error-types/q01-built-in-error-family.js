/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q01
   ============================================================= */

// ---- QUESTION ----
// Which error types does JavaScript give you out of the box, and how can you
// list their names without throwing anything?

// ---- EXPLANATION ----
// JavaScript ships a small family of error constructors. Error is the parent,
// and EvalError, RangeError, ReferenceError, SyntaxError, TypeError, URIError
// and AggregateError all inherit from it.
// Every constructor is a normal global value, so you can put them in an array
// and read the .name property of each one without ever throwing.
// The trap: the constructor's .name and an instance's .name look the same, but
// one comes from the function and the other from the prototype.

// ---- CODE ----
const builtInErrorConstructors = [
  Error,
  EvalError,
  RangeError,
  ReferenceError,
  SyntaxError,
  TypeError,
  URIError,
  AggregateError,
];

for (const errorConstructor of builtInErrorConstructors) {
  console.log("constructor:", errorConstructor.name);
}

console.log("how many built-in error types:", builtInErrorConstructors.length);
console.log("Error is the parent of TypeError:", Object.getPrototypeOf(TypeError) === Error);

// ---- OUTPUT ----
// constructor: Error
// constructor: EvalError
// constructor: RangeError
// constructor: ReferenceError
// constructor: SyntaxError
// constructor: TypeError
// constructor: URIError
// constructor: AggregateError
// how many built-in error types: 8
// Error is the parent of TypeError: true

// ---- ANSWER ----
// JavaScript has eight built-in error constructors, and every one of them
// inherits from Error.
