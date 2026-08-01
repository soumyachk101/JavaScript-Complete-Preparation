/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q12
   ============================================================= */

// ---- QUESTION ----
// How does a rest parameter differ from the old arguments object, and why do
// arrow functions have no arguments of their own?

// ---- EXPLANATION ----
// Inside a regular function, arguments is an old, array-like object: it has
// indexes and a length but no map, filter, or reduce, so using array methods
// on it needs a conversion first. A rest parameter is a real Array from the
// start, so those methods just work. Arrow functions do not get their own
// arguments binding at all - writing `arguments` inside an arrow looks it up
// in the nearest enclosing regular function's scope instead.

// ---- CODE ----
function regularFunctionWithArguments() {
  return arguments;
}

function regularFunctionWithRest(...args) {
  return args;
}

const argumentsResult = regularFunctionWithArguments(1, 2, 3);
const restResult = regularFunctionWithRest(1, 2, 3);

console.log("Array.isArray(arguments)?", Array.isArray(argumentsResult));
console.log("Array.isArray(rest)?", Array.isArray(restResult));
console.log("typeof arguments.map?", typeof argumentsResult.map);
console.log("typeof rest.map?", typeof restResult.map);
console.log("rest doubled:", restResult.map((number) => number * 2));

function outerRegularFunction() {
  const innerArrowFunction = () => arguments; // borrows outerRegularFunction's arguments
  return innerArrowFunction();
}

const borrowedArguments = outerRegularFunction("a", "b");
console.log("arrow borrowed outer arguments:", Array.from(borrowedArguments));

// ---- OUTPUT ----
// Array.isArray(arguments)? false
// Array.isArray(rest)? true
// typeof arguments.map? undefined
// typeof rest.map? function
// rest doubled: [ 2, 4, 6 ]
// arrow borrowed outer arguments: [ 'a', 'b' ]

// ---- ANSWER ----
// arguments is an array-like object without array methods, and only regular
// functions have one; a rest parameter is always a real array, and arrow
// functions have no arguments of their own, they see the enclosing scope's.
