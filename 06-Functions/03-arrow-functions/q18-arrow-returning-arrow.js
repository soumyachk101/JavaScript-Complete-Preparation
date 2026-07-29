/* =============================================================
   06-Functions / 03-arrow-functions / Q18
   ============================================================= */

// ---- QUESTION ----
// How does an arrow function that returns another arrow function create a reusable function factory with closure?

// ---- EXPLANATION ----
// When one arrow function returns another arrow function, it's a function factory.
// The inner arrow remembers the outer parameter via closure, and it doesn't get lost even after the call ends.
// This pattern lets you create many differently configured versions of the same logic.
// Common bug: using the factory without calling it -- the result of
// `makeMultiplier(2)` is a function, it must be called again with `(...)`, otherwise a "not a function" TypeError appears.

// ---- CODE ----
const makeMultiplier = (multiplyBy) => (inputNumber) => inputNumber * multiplyBy;

const doubleIt = makeMultiplier(2);
const tripleIt = makeMultiplier(3);

console.log("doubleIt(25):", doubleIt(25));
console.log("tripleIt(25):", tripleIt(25));
console.log("factories are separate:", doubleIt(10), tripleIt(10));

const makePrefixer = (prefixText) => (mainText) => prefixText + mainText;
const addRupee = makePrefixer("Rs. ");
console.log("prefixed price:", addRupee("1500"));

const priceList = [10, 20, 30];
console.log("used inside map:", priceList.map(makeMultiplier(5)));

try {
  makeMultiplier(2)(3)(4);
} catch (err) {
  console.log("calling one step too far:", err.message);
}

// ---- OUTPUT ----
// doubleIt(25): 50
// tripleIt(25): 75
// factories are separate: 20 30
// prefixed price: Rs. 1500
// used inside map: [ 50, 100, 150 ]
// calling one step too far: makeMultiplier(...)(...) is not a function

// ---- ANSWER ----
// Returning an arrow from an arrow, with closure, gives a configurable function factory.
// Each step must be called with separate parentheses, one extra call causes a TypeError.
