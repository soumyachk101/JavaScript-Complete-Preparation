/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q05
   ============================================================= */

// ---- QUESTION ----
// What do you get when you read a var before its declaration line, compared to
// reading a let before its declaration line?

// ---- EXPLANATION ----
// Every declaration is registered when the scope is created, long before the
// line that assigns a value runs.
// A var is registered and immediately initialized to undefined, so reading it
// early gives you undefined and no complaint at all.
// A let or const is registered but left uninitialized, so reading it early
// throws a ReferenceError instead.
// ES6 chose the throwing behaviour because a silent undefined hides real typos
// and ordering bugs.
// The trap is thinking let is "not hoisted" - it is hoisted, it just refuses to
// be read yet.

// ---- CODE ----
function readWithVar() {
  console.log("var before its line:", hoistedTotal);
  var hoistedTotal = 10;
  console.log("var after its line: ", hoistedTotal);
}

function readWithLet() {
  try {
    console.log(lexicalTotal);
  } catch (error) {
    console.log("let before its line ->", error.constructor.name + ":", error.message);
  }
  let lexicalTotal = 10;
  console.log("let after its line: ", lexicalTotal);
}

readWithVar();
readWithLet();

// ---- OUTPUT ----
// var before its line: undefined
// var after its line:  10
// let before its line -> ReferenceError: Cannot access 'lexicalTotal' before initialization
// let after its line:  10

// ---- ANSWER ----
// A var reads as undefined before its line, while a let throws a ReferenceError
// because it is hoisted but deliberately left uninitialized.
