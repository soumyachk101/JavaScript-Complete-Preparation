/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does using a let variable before its declaration line throw, even though
// the variable clearly exists in that block?

// ---- EXPLANATION ----
// let and const bindings are created when the block starts but stay
// uninitialised until execution reaches the declaration line. That gap is the
// temporal dead zone, and touching the name inside it is a ReferenceError.
// var behaves differently: it is initialised to undefined right away, so an
// early read gives undefined instead of an error.
// typeof does NOT save you here - on a TDZ name typeof throws as well.

// ---- CODE ----
function readVarTooEarly() {
  const earlyValue = hoistedCounter;
  var hoistedCounter = 5;
  return earlyValue;
}

console.log("var read before declaration:", readVarTooEarly());

try {
  console.log(deployCount);
  let deployCount = 5;
} catch (error) {
  console.log("let read before declaration:", error.name);
  console.log("constructor                :", error.constructor.name);
}

try {
  console.log(typeof releaseTag);
  const releaseTag = "v1.0.0";
} catch (error) {
  console.log("typeof inside the TDZ      :", error.name);
}

// ---- OUTPUT ----
// var read before declaration: undefined
// let read before declaration: ReferenceError
// constructor                : ReferenceError
// typeof inside the TDZ      : ReferenceError

// ---- ANSWER ----
// let and const live in a temporal dead zone until their declaration runs, and
// reading them there - even with typeof - throws a ReferenceError.
