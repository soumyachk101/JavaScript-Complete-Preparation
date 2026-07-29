/* =============================================================
   06-Functions / 04-scope-and-closure / Q25
   ============================================================= */

// ---- QUESTION ----
// In a loop with setTimeout, what does each callback print and why does all async output come after every synchronous line?

// ---- EXPLANATION ----
// A setTimeout callback doesn't run immediately - it goes to the task queue, and runs only after all sync code finishes.
// So even with a 0ms delay, the output comes AFTER every sync log - that's the event loop's rule.
// With var in a loop, all callbacks share the same variable, so by the time they run late, everyone sees the final value (3).
// With let, each iteration has its own binding, so 0, 1, 2 come out correctly.
// Common bug: thinking "0 delay means immediately", and passing an index in a
// var loop, getting the same value in every callback.

// ---- CODE ----
console.log("script start");

for (var varLoopIndex = 0; varLoopIndex < 3; varLoopIndex++) {
  setTimeout(function varTimer() {
    console.log("var loop timer sees index ->", varLoopIndex);
  }, 0);
}

for (let letLoopIndex = 0; letLoopIndex < 3; letLoopIndex++) {
  setTimeout(function letTimer() {
    console.log("let loop timer sees index ->", letLoopIndex);
  }, 0);
}

function scheduleGreeting(userName) {
  setTimeout(function greetLater() {
    console.log("closure remembered userName ->", userName);
  }, 0);
  console.log("scheduled greeting for ->", userName);
}

scheduleGreeting("Soumya");
console.log("script end");

// ---- OUTPUT ----
// script start
// scheduled greeting for -> Soumya
// script end
// var loop timer sees index -> 3
// var loop timer sees index -> 3
// var loop timer sees index -> 3
// let loop timer sees index -> 0
// let loop timer sees index -> 1
// let loop timer sees index -> 2
// closure remembered userName -> Soumya

// ---- ANSWER ----
// All sync lines run first, then the setTimeout callbacks - with var everyone sees 3, with let they see 0/1/2.
