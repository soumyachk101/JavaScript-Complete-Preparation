/* =============================================================
   06-Functions / 01-function-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// What happens when a function returns another function, and how do you call it?

// ---- EXPLANATION ----
// A function is a value, so it can also be returned. This is called a higher-order function.
// The outer function is a "factory" - it creates a new function based on settings.
// It needs to be called twice: `makeMultiplier(3)(10)` - the first parentheses for the factory,
// the second for the inner function.
// Bug: calling parentheses only once just gives back the function object, not a number.

// ---- CODE ----
function makeMultiplier(multiplierValue) {
  return function (inputNumber) {
    return inputNumber * multiplierValue;
  };
}

const tripleNumber = makeMultiplier(3);
console.log("triple 10 ->", tripleNumber(10));
console.log("in one line ->", makeMultiplier(5)(10));
console.log("single parens ->", typeof makeMultiplier(3));

function makeGreeter(greetingWord) {
  return (userName) => greetingWord + ", " + userName;
}

const greetInBangla = makeGreeter("Nomoshkar");
console.log(greetInBangla("Soumya"));

// ---- OUTPUT ----
// triple 10 -> 30
// in one line -> 50
// single parens -> function
// Nomoshkar, Soumya

// ---- ANSWER ----
// When a function returns a function, you need two sets of parentheses - one for the factory, one for the result.
