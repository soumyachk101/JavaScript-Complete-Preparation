/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you implement compose (right-to-left) and pipe (left-to-right) with reduce, and how do their results differ?

// ---- EXPLANATION ----
// Function composition means joining small functions to build one bigger function.
// compose(f, g, h)(value) means f(g(h(value))) - right to left, like math notation.
// pipe(f, g, h)(value) means h(g(f(value))) - left to right, easier to read.
// reduceRight builds compose, reduce builds pipe - both use the same reduce pattern.
// Common bug: mixing up the order - for non-commutative steps like subtract
// and divide, compose and pipe give different answers, and the bug is hard to catch.

// ---- CODE ----
const addTen = (inputNumber) => inputNumber + 10;
const doubleIt = (inputNumber) => inputNumber * 2;
const subtractThree = (inputNumber) => inputNumber - 3;

function composeFunctions(...functionList) {
  return function composedFunction(initialValue) {
    return functionList.reduceRight((currentValue, singleFunction) => singleFunction(currentValue), initialValue);
  };
}

function pipeFunctions(...functionList) {
  return function pipedFunction(initialValue) {
    return functionList.reduce((currentValue, singleFunction) => singleFunction(currentValue), initialValue);
  };
}

const composedCalculation = composeFunctions(subtractThree, doubleIt, addTen);
const pipedCalculation = pipeFunctions(subtractThree, doubleIt, addTen);

console.log("compose(subtractThree, doubleIt, addTen)(5) = subtractThree(doubleIt(addTen(5))):", composedCalculation(5));
console.log("pipe(subtractThree, doubleIt, addTen)(5) = addTen(doubleIt(subtractThree(5))):", pipedCalculation(5));
console.log("same functions, different order, different answer:", composedCalculation(5) !== pipedCalculation(5));

// pipe reads in the order you would say it out loud
const trimText = (inputText) => inputText.trim();
const lowerText = (inputText) => inputText.toLowerCase();
const dashText = (inputText) => inputText.split(" ").join("-");

const makeSlug = pipeFunctions(trimText, lowerText, dashText);
console.log("slug from pipe:", makeSlug("   Hello JavaScript World  "));

const makeSlugComposed = composeFunctions(dashText, lowerText, trimText);
console.log("same slug from compose (reversed list):", makeSlugComposed("   Hello JavaScript World  "));

console.log("empty pipe returns the value unchanged:", pipeFunctions()(42));

// ---- OUTPUT ----
// compose(subtractThree, doubleIt, addTen)(5) = subtractThree(doubleIt(addTen(5))): 27
// pipe(subtractThree, doubleIt, addTen)(5) = addTen(doubleIt(subtractThree(5))): 14
// same functions, different order, different answer: true
// slug from pipe: hello-javascript-world
// same slug from compose (reversed list): hello-javascript-world
// empty pipe returns the value unchanged: 42

// ---- ANSWER ----
// compose = right to left (reduceRight), pipe = left to right (reduce).
// The same function list, reversed order, gives a different answer.
