/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q22
   ============================================================= */

// ---- QUESTION ----
// What are the placement rules for a rest parameter - must it be last, and
// can a function have more than one?

// ---- EXPLANATION ----
// A rest parameter has to be the final parameter in a function's signature,
// because it greedily collects "everything left over" - the engine would not
// know how many arguments to leave for a parameter written after it. For the
// same reason a function can only have one rest parameter. Writing
// function bad(...rest, last) {} is a SyntaxError at parse time, not a
// runtime error, so it cannot even be written as working code - it is
// demonstrated below only through eval(), wrapped in try/catch.

// ---- CODE ----
function validOrderExample(firstArgument, ...remainingArguments) {
  return { firstArgument, remainingArguments };
}

console.log("valid form works:", validOrderExample(1, 2, 3, 4));

try {
  // eslint-disable-next-line no-eval
  eval("function bad(...rest, last) {}");
  console.log("unexpected: eval did not throw");
} catch (parseError) {
  console.log("caught error name   :", parseError.constructor.name);
  console.log("caught error message:", parseError.message);
}

// ---- OUTPUT ----
// valid form works: { firstArgument: 1, remainingArguments: [ 2, 3, 4 ] }
// caught error name   : SyntaxError
// caught error message: Rest parameter must be last formal parameter

// ---- ANSWER ----
// A rest parameter must be the last parameter and a function may have only
// one; putting anything after it (...rest, last) is a SyntaxError.
