/* =============================================================
   06-Functions / 08-practice-problems / Q08
   ============================================================= */

// ---- QUESTION ----
// Two loops schedule setTimeout callbacks, one using `let` and one using `var`.
// What is the exact printed order and which values appear?

// ---- EXPLANATION ----
// `let` creates a new binding for each iteration, so each callback keeps its own copy -> 1, 2, 3.
// `var` is function-scoped, one shared binding -> all callbacks see the final value 4.
// Even though every setTimeout is 0 ms, sync code finishes first, so the
// "both loops registered" line appears at the start.
// Common bug: thinking of `let` as just "modern var" -- the real difference is per-iteration binding.

// ---- CODE ----
for (let letIndex = 1; letIndex <= 3; letIndex++) {
  setTimeout(function () {
    console.log("let letIndex ->", letIndex);
  }, 0);
}

for (var varIndex = 1; varIndex <= 3; varIndex++) {
  setTimeout(function () {
    console.log("var varIndex ->", varIndex);
  }, 0);
}

console.log("both loops registered");

// ---- OUTPUT ----
// both loops registered
// let letIndex -> 1
// let letIndex -> 2
// let letIndex -> 3
// var varIndex -> 4
// var varIndex -> 4
// var varIndex -> 4

// ---- ANSWER ----
// let creates a new binding per iteration, var gives one shared binding.
// Sync code always finishes before the timer callbacks.
