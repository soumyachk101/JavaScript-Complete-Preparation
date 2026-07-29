/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q14
   ============================================================= */

// ---- QUESTION ----
// Why are global variables considered risky?

// ---- EXPLANATION ----
// Anything in the program can read and overwrite them, so a name collision
// between your code and a library silently corrupts state. They also make
// functions impossible to test in isolation, because the result depends on
// hidden outside state.
// Fix: keep values inside functions and pass them as parameters, returning
// new values instead of mutating shared ones.

// ---- CODE ----
let sharedTotal = 0;                       // risky global state

function addToSharedTotal(amount) {
  sharedTotal += amount;                   // depends on hidden state
  return sharedTotal;
}

console.log("first call:", addToSharedTotal(10));
console.log("second call:", addToSharedTotal(10));   // different result, same input

function addPure(currentTotal, amount) {   // no hidden state
  return currentTotal + amount;
}

console.log("pure call:", addPure(0, 10));
console.log("pure call again:", addPure(0, 10));     // same input, same result

// ---- OUTPUT ----
// first call: 10
// second call: 20
// pure call: 10
// pure call again: 10

// ---- ANSWER ----
// Any code can overwrite them and they hide state, which makes results
// unpredictable and testing hard.
