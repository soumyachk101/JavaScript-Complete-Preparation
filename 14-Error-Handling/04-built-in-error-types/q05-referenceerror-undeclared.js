/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q05
   ============================================================= */

// ---- QUESTION ----
// Which error do you get when you read a variable that was never declared, and
// how is that different from a variable that holds undefined?

// ---- EXPLANATION ----
// Reading a name that exists nowhere in scope is a ReferenceError: the engine
// cannot even resolve the identifier.
// A declared variable that holds undefined is completely different - the name
// resolves fine, the value is just undefined.
// The safe way to probe a name you are unsure about is typeof, which is the one
// operator allowed to return "undefined" for an undeclared identifier.

// ---- CODE ----
let declaredButEmpty;

console.log("declared but empty:", declaredButEmpty);
console.log("typeof it         :", typeof declaredButEmpty);

try {
  console.log(neverDeclaredCounter);
} catch (error) {
  console.log("undeclared read   :", error.name);
  console.log("constructor       :", error.constructor.name);
}

console.log("typeof undeclared :", typeof neverDeclaredCounter);

// ---- OUTPUT ----
// declared but empty: undefined
// typeof it         : undefined
// undeclared read   : ReferenceError
// constructor       : ReferenceError
// typeof undeclared : undefined

// ---- ANSWER ----
// An undeclared name throws a ReferenceError, while a declared empty variable
// simply reads as undefined; typeof probes a name without throwing.
