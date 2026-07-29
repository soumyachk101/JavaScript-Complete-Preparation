/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q07
   ============================================================= */

// ---- QUESTION ----
// Why can you declare the same var twice in one scope but not the same let
// twice?

// ---- EXPLANATION ----
// var declarations are merged: a second var with the same name in the same
// scope is simply ignored and only the assignment runs.
// let and const refuse this and raise a SyntaxError, which the engine reports
// before a single line of that code executes.
// Mixing them is also rejected, so a var and a let with the same name in the
// same scope is an error too.
// Because it is a SyntaxError you cannot try/catch it in the same file, so this
// demo compiles the bad code with the Function constructor instead.
// The trap is a duplicate var quietly wiping an earlier value in a long
// function.

// ---- CODE ----
var duplicateVar = "first value";
var duplicateVar = "second value";
console.log("var redeclared, no complaint:", duplicateVar);

try {
  new Function("let duplicateLet = 1; let duplicateLet = 2;");
} catch (error) {
  console.log("let redeclared ->", error.constructor.name + ":", error.message);
}

try {
  new Function("var mixedName = 1; let mixedName = 2;");
} catch (error) {
  console.log("var then let, same name ->", error.constructor.name + ":", error.message);
}

let sameNameDifferentBlock = "outer";
{
  let sameNameDifferentBlock = "inner";
  console.log("same name in a nested block is legal:", sameNameDifferentBlock);
}
console.log("outer binding untouched:", sameNameDifferentBlock);

// ---- OUTPUT ----
// var redeclared, no complaint: second value
// let redeclared -> SyntaxError: Identifier 'duplicateLet' has already been declared
// var then let, same name -> SyntaxError: Identifier 'mixedName' has already been declared
// same name in a nested block is legal: inner
// outer binding untouched: outer

// ---- ANSWER ----
// var silently merges duplicate declarations, while let and const reject them
// with a SyntaxError unless the second one lives in a different block.
