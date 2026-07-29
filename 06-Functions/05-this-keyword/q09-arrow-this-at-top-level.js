/* =============================================================
   06-Functions / 05-this-keyword / Q09
   ============================================================= */

// ---- QUESTION ----
// What is `this` inside an arrow function defined at the top level of a Node module?

// ---- EXPLANATION ----
// An arrow function doesn't create its own this, it takes it from the outer scope.
// For an arrow written at the top level, the outer scope is the module scope, where this === module.exports.
// So inside the arrow too, this is an empty object {}.
// Understanding this explains why making a top-level arrow into an object method is a mistake.

// ---- CODE ----
const showTopLevelThis = () => {
  console.log("arrow's this === module.exports ->", this === module.exports);
  console.log("arrow's this ->", this);
};

showTopLevelThis();

// ---- OUTPUT ----
// arrow's this === module.exports -> true
// arrow's this -> {}

// ---- ANSWER ----
// A top-level arrow gets this from the outer module scope, which is module.exports ({}).
