/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q03
   ============================================================= */

// ---- QUESTION ----
// What exactly makes a function a higher-order function, and can you show both kinds in one file?

// ---- EXPLANATION ----
// A higher-order function (HOF) means: a function that either (1) takes another
// function as an argument, or (2) returns a new function - or does both.
// This is possible because functions are first-class citizens in JS - they can
// be stored in variables, passed around, and returned.
// Why it's needed: repeated logic can be kept in one place, and different
// behaviors can be given via callbacks.
// Common bug: writing return makeCounter() when returning - then you get the
// result, not the function.

// ---- CODE ----
// kind 1: takes a function as an argument
function applyToNumber(numberValue, transformCallback) {
  return transformCallback(numberValue);
}

// kind 2: returns a new function
function makeMultiplier(multiplierValue) {
  return function multiplyBy(inputNumber) {
    return inputNumber * multiplierValue;
  };
}

const doubleNumber = makeMultiplier(2);
const tripleNumber = makeMultiplier(3);

console.log("applyToNumber with square:", applyToNumber(7, (inputNumber) => inputNumber * inputNumber));
console.log("doubleNumber(10):", doubleNumber(10));
console.log("tripleNumber(10):", tripleNumber(10));
console.log("typeof makeMultiplier(5):", typeof makeMultiplier(5));

// both kinds together: takes a callback AND returns a function
function makeLoggedFunction(originalFunction, labelText) {
  return function loggedVersion(inputNumber) {
    const outputValue = originalFunction(inputNumber);
    console.log(labelText + "(" + inputNumber + ") =", outputValue);
    return outputValue;
  };
}

const loggedDouble = makeLoggedFunction(doubleNumber, "double");
loggedDouble(21);

// ---- OUTPUT ----
// applyToNumber with square: 49
// doubleNumber(10): 20
// tripleNumber(10): 30
// typeof makeMultiplier(5): function
// double(21) = 42

// ---- ANSWER ----
// HOF = a function that takes a function as an argument or returns a function (or both).
// map, filter, setTimeout are all HOFs.
