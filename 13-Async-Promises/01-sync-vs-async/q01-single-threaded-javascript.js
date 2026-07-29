/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q01
   ============================================================= */

// ---- QUESTION ----
// What does it mean to say that JavaScript is single-threaded?

// ---- EXPLANATION ----
// JavaScript runs your code on one thread with one call stack, so exactly one
// piece of code executes at any moment. Each statement runs to completion
// before the next one starts - nothing can cut in halfway through a function.
// Async features like setTimeout do not create a second thread; they only
// arrange for a callback to run later, when the single thread is free again.
// The common trap is imagining two functions running "at the same time".

// ---- CODE ----
const workLog = [];

function prepareIngredients() {
  workLog.push("prepareIngredients");
  console.log("running prepareIngredients");
}

function cookMeal() {
  workLog.push("cookMeal");
  console.log("running cookMeal");
}

function serveMeal() {
  workLog.push("serveMeal");
  console.log("running serveMeal");
}

prepareIngredients();
cookMeal();
serveMeal();

console.log("order of work on the single thread:", workLog.join(" -> "));
console.log("number of functions running at once:", 1);

// ---- OUTPUT ----
// running prepareIngredients
// running cookMeal
// running serveMeal
// order of work on the single thread: prepareIngredients -> cookMeal -> serveMeal
// number of functions running at once: 1

// ---- ANSWER ----
// One thread and one call stack means one function at a time, start to finish,
// in source order - async work is scheduled, never run in parallel.
