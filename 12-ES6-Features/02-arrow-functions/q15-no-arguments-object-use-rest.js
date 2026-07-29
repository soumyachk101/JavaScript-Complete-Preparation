/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q15
   ============================================================= */

// ---- QUESTION ----
// Arrow functions have no arguments object, so what do you use instead?

// ---- EXPLANATION ----
// A normal function silently receives an array-like arguments object holding
// every argument passed to it. An arrow does not create one.
// If an arrow mentions arguments, the name is resolved in the enclosing scope:
// inside a normal function it sees that outer function's arguments, and with no
// enclosing function it throws a ReferenceError.
// The ES6 replacement is a rest parameter, (...values), which gives you a real
// array - so map, filter and reduce work directly on it.
// The trap: an arrow nested in a normal function reads the wrong arguments and
// looks like it "works".

// ---- CODE ----
function sumOldWay() {
  let total = 0;
  for (let index = 0; index < arguments.length; index++) {
    total += arguments[index];
  }
  return total;
}

const sumWithRest = (...values) => values.reduce((total, value) => total + value, 0);
const collectArguments = (...values) => values;

function outerFunction() {
  const innerArrow = () => arguments.length;
  return "arrow inside a function saw the OUTER arguments, length " + innerArrow();
}

const probeArguments = () => {
  try {
    return "arrow found an arguments object in an enclosing scope, length " + arguments.length;
  } catch (error) {
    return "arrow has no arguments of its own: " + error.constructor.name;
  }
};

console.log("old way with arguments:", sumOldWay(1, 2, 3, 4));
console.log("rest parameter        :", sumWithRest(1, 2, 3, 4));
console.log("rest is a real array? ", Array.isArray(collectArguments(1, 2, 3)));
console.log("arguments is array?   ", Array.isArray((function () { return arguments; })(1, 2, 3)));
console.log(outerFunction(10, 20, 30));
console.log(probeArguments());

// ---- OUTPUT ----
// old way with arguments: 10
// rest parameter        : 10
// rest is a real array?  true
// arguments is array?    false
// arrow inside a function saw the OUTER arguments, length 3
// arrow found an arguments object in an enclosing scope, length 5

// ---- ANSWER ----
// Arrows never get their own arguments object - collect the arguments with a rest
// parameter (...values), which is a real array.
