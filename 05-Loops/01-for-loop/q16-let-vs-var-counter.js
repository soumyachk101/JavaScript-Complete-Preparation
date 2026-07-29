/* =============================================================
   05-Loops / 01-for-loop / Q16
   ============================================================= */

// ---- QUESTION ----
// What is the difference between using `let` and `var` as the loop counter?

// ---- EXPLANATION ----
// let creates a NEW binding on every iteration — so each callback remembers
// its own separate value.
// var creates only ONE variable for the whole function — every callback sees
// the same variable, and after the loop ends its value is 3.
// This difference only becomes visible when using callbacks (like setTimeout).

// ---- CODE ----
console.log("Using var:");
for (var varCounter = 0; varCounter < 3; varCounter++) {
  setTimeout(function () {
    console.log("  varCounter =", varCounter);
  }, 0);
}

setTimeout(function () {
  console.log("Using let:");
  for (let letCounter = 0; letCounter < 3; letCounter++) {
    setTimeout(function () {
      console.log("  letCounter =", letCounter);
    }, 0);
  }
}, 20);

// ---- OUTPUT ----
// Using var:
//   varCounter = 3
//   varCounter = 3
//   varCounter = 3
// Using let:
//   letCounter = 0
//   letCounter = 1
//   letCounter = 2

// ---- ANSWER ----
// let = a new binding per iteration. var = only one, so all callbacks see 3.
// Always use let in loops.
