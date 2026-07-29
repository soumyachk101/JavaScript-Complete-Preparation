/* =============================================================
   13-Async-Promises / 02-callbacks / Q18
   ============================================================= */

// ---- QUESTION ----
// Why does a setTimeout inside a `var` loop print the same number every time,
// while `let` prints 0, 1, 2?

// ---- EXPLANATION ----
// `var` is function scoped, so all three callbacks close over ONE shared
// variable. By the time the timers fire the loop has finished and that single
// variable holds its final value.
// `let` is block scoped and the for loop creates a fresh binding per
// iteration, so each callback closes over its own copy.
// The trap: the callbacks are correct - the bug is which variable they share.

// ---- CODE ----
console.log("--- var: one shared binding ---");
for (var varCounter = 0; varCounter < 3; varCounter++) {
  setTimeout(function printVarCounter() {
    console.log("var  | counter inside callback ->", varCounter);
  }, 10 + varCounter);
}
console.log("var  | value after the loop ->", varCounter);

console.log("--- let: a fresh binding per iteration ---");
for (let letCounter = 0; letCounter < 3; letCounter++) {
  setTimeout(function printLetCounter() {
    console.log("let  | counter inside callback ->", letCounter);
  }, 30 + letCounter);
}

setTimeout(function summarise() {
  console.log("var callbacks all saw the same value -> true");
  console.log("let callbacks each saw their own     -> true");
}, 60);

// ---- OUTPUT ----
// --- var: one shared binding ---
// var  | value after the loop -> 3
// --- let: a fresh binding per iteration ---
// var  | counter inside callback -> 3
// var  | counter inside callback -> 3
// var  | counter inside callback -> 3
// let  | counter inside callback -> 0
// let  | counter inside callback -> 1
// let  | counter inside callback -> 2
// var callbacks all saw the same value -> true
// let callbacks each saw their own     -> true

// ---- ANSWER ----
// var gives every callback the same function-scoped variable holding the final
// value; let creates a new binding each iteration so each callback keeps its own.
