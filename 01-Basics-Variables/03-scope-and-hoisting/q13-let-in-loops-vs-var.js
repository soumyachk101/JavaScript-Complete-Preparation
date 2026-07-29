/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q13
   ============================================================= */

// ---- QUESTION ----
// Why does a loop counter declared with var behave differently from one
// declared with let when used inside setTimeout?

// ---- EXPLANATION ----
// let creates a fresh binding for every iteration, so each callback captures
// its own copy of the counter.
// var creates ONE binding for the whole function, so every callback sees the
// same variable - and by the time the callbacks run, the loop has finished and
// that single variable holds its final value.

// ---- CODE ----
for (var varIndex = 0; varIndex < 3; varIndex++) {
  setTimeout(function () {
    console.log("var callback sees:", varIndex);
  }, 0);
}

setTimeout(function () {
  for (let letIndex = 0; letIndex < 3; letIndex++) {
    setTimeout(function () {
      console.log("let callback sees:", letIndex);
    }, 0);
  }
}, 20);

// ---- OUTPUT ----
// var callback sees: 3
// var callback sees: 3
// var callback sees: 3
// let callback sees: 0
// let callback sees: 1
// let callback sees: 2

// ---- ANSWER ----
// let gives every iteration its own binding; var shares one, so all callbacks
// see the final value.
