/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you spread an array into a function call's arguments, e.g.
// fn(...argsArray), and what did that replace?

// ---- EXPLANATION ----
// fn(...argsArray) unpacks each element of argsArray into its own argument
// position, so fn(...[1, 2, 3]) calls fn(1, 2, 3). Before ES6, the way to
// call a function with an array of arguments was fn.apply(null, argsArray),
// which also forces you to pick a `this` value even when you do not need one.
// Spread reads more directly and works the same for regular function calls,
// method calls, and constructor calls with `new`.

// ---- CODE ----
function addThreeNumbers(firstNumber, secondNumber, thirdNumber) {
  return firstNumber + secondNumber + thirdNumber;
}

const numberArgs = [5, 10, 15];

const resultWithApply = addThreeNumbers.apply(null, numberArgs);
const resultWithSpread = addThreeNumbers(...numberArgs);

console.log("resultWithApply :", resultWithApply);
console.log("resultWithSpread:", resultWithSpread);
console.log("same result?", resultWithApply === resultWithSpread);

// ---- OUTPUT ----
// resultWithApply : 30
// resultWithSpread: 30
// same result? true

// ---- ANSWER ----
// fn(...argsArray) unpacks an array into positional arguments, replacing the
// older, more awkward fn.apply(null, argsArray) pattern.
