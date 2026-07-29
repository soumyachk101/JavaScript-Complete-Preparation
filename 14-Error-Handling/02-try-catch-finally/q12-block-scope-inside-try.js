/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q12
   ============================================================= */

// ---- QUESTION ----
// Can you use a let or const that was declared inside the try block from the
// catch block or from code after it?

// ---- EXPLANATION ----
// try, catch and finally each have their own block scope. A let or const
// declared inside try exists only inside that block.
// The catch block is a separate scope, so it cannot see those bindings, and
// neither can any code after the whole statement.
// The trap: parsing a value inside try and then trying to use it afterwards,
// which fails with a ReferenceError instead of the value you expected.

// ---- CODE ----
try {
  const parsedLimit = Number("25");
  let attemptCount = 1;
  console.log("inside try:", parsedLimit, attemptCount);
  throw new Error("something failed after parsing");
} catch (error) {
  console.log("inside catch:", error.message);
  try {
    console.log("can catch see parsedLimit?", parsedLimit);
  } catch (scopeError) {
    console.log("catch cannot see it:", scopeError.name);
  }
}

try {
  console.log("after the statement:", parsedLimit);
} catch (scopeError) {
  console.log("code after the statement cannot see it either:", scopeError.name);
}

var visibleEverywhere = "var ignores block scope, but prefer let and const";
console.log(visibleEverywhere);

// ---- OUTPUT ----
// inside try: 25 1
// inside catch: something failed after parsing
// catch cannot see it: ReferenceError
// code after the statement cannot see it either: ReferenceError
// var ignores block scope, but prefer let and const

// ---- ANSWER ----
// let and const declared inside try are scoped to that block only, so catch
// and later code cannot reach them.
