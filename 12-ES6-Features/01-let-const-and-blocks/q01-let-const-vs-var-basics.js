/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q01
   ============================================================= */

// ---- QUESTION ----
// What are the practical differences between declaring a variable with var,
// let and const?

// ---- EXPLANATION ----
// var is the original ES5 declaration: function scoped and freely reassignable.
// ES6 added let and const, which are block scoped instead of function scoped.
// let can be reassigned later; const locks the binding after its first value,
// and const also refuses to be declared without an initializer.
// They were added because function scope surprised everyone inside if blocks
// and loops.
// The common trap is reading const as "constant data" - it only freezes the
// name, never the value the name points at.

// ---- CODE ----
var legacyCounter = 1;
legacyCounter = 2;
console.log("var declared then reassigned:", legacyCounter);

let itemCount = 5;
itemCount = 6;
console.log("let declared then reassigned:", itemCount);

const maxRetries = 3;
console.log("const holds its value:", maxRetries);

try {
  eval("const taxRate;");
} catch (error) {
  console.log("const with no initializer ->", error.constructor.name + ":", error.message);
}

let pendingOrders;
console.log("let with no initializer is fine:", pendingOrders);

// ---- OUTPUT ----
// var declared then reassigned: 2
// let declared then reassigned: 6
// const holds its value: 3
// const with no initializer -> SyntaxError: Missing initializer in const declaration
// let with no initializer is fine: undefined

// ---- ANSWER ----
// var is function scoped and reassignable, let is block scoped and reassignable,
// const is block scoped, needs an initializer and cannot be reassigned.
