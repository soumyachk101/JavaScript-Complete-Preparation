/* =============================================================
   06-Functions / 07-recursion / Q01
   ============================================================= */

// ---- QUESTION ----
// What is recursion, and how does a function that calls itself finally stop?

// ---- BEKKHA (Bangla) ----
// Recursion mane ekta function nijeke abar call kore, choto problem e bhenge.
// Prottek call e input ektu kore chhoto hoy, tai ek somoy base case e giye thame.
// Base case holo sei condition jekhane recursion ar call na kore return kore.
// WHY: onek problem (tree, nested data) loop diye lekha kothin, recursion e sohoj.
// Common bug: input chhoto na kore same value diye call kora -> function kokhono thame na.

// ---- CODE ----
function sayHello(remainingTimes) {
  if (remainingTimes === 0) {
    return; // base case: ekhane recursion thame
  }
  console.log("Hello! remainingTimes = " + remainingTimes);
  sayHello(remainingTimes - 1); // recursive case: input chhoto hocche
}

sayHello(3);
console.log("Function finished without any loop keyword");

// ---- OUTPUT ----
// Hello! remainingTimes = 3
// Hello! remainingTimes = 2
// Hello! remainingTimes = 1
// Function finished without any loop keyword

// ---- UTTOR (short answer) ----
// Recursion = function nijeke call kore, input chhoto kore kore.
// Base case na thakle kokhono thambe na.
