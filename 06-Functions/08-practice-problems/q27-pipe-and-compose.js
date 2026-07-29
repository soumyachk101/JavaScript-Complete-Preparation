/* =============================================================
   06-Functions / 08-practice-problems / Q27
   ============================================================= */

// ---- QUESTION ----
// Write pipe and compose helpers that chain small functions into one function.

// ---- EXPLANATION ----
// pipe runs the functions left to right, feeding each result into the next function.
// compose does the same thing right to left, matching the way f(g(h(x))) reads on paper.
// Both are a one-line reduce, because chaining is just folding a value through a list of functions.
// WHY: it replaces deeply nested calls with a flat, readable list of named transformation steps.
// Common trap: mixing the two orders up - the same functions in the wrong direction give a different answer.

// ---- CODE ----
function pipe(...functionList) {
  return function (initialValue) {
    return functionList.reduce((currentValue, currentFunction) => currentFunction(currentValue), initialValue);
  };
}

function compose(...functionList) {
  return function (initialValue) {
    return functionList.reduceRight((currentValue, currentFunction) => currentFunction(currentValue), initialValue);
  };
}

const addTen = (inputNumber) => inputNumber + 10;
const doubleIt = (inputNumber) => inputNumber * 2;
const subtractThree = (inputNumber) => inputNumber - 3;

console.log("pipe(addTen, doubleIt, subtractThree)(5) ->", pipe(addTen, doubleIt, subtractThree)(5));
console.log("compose(addTen, doubleIt, subtractThree)(5) ->", compose(addTen, doubleIt, subtractThree)(5));
console.log("same functions, opposite order, different result ->",
  pipe(addTen, doubleIt, subtractThree)(5) !== compose(addTen, doubleIt, subtractThree)(5));

const trimText = (inputText) => inputText.trim();
const lowerCaseText = (inputText) => inputText.toLowerCase();
const spacesToDashes = (inputText) => inputText.replace(/\s+/g, "-");

const makeSlug = pipe(trimText, lowerCaseText, spacesToDashes);
console.log("slug ->", makeSlug("   Hello JavaScript World  "));

console.log("pipe with no functions returns the input unchanged ->", pipe()(42));

// ---- OUTPUT ----
// pipe(addTen, doubleIt, subtractThree)(5) -> 27
// compose(addTen, doubleIt, subtractThree)(5) -> 14
// same functions, opposite order, different result -> true
// slug -> hello-javascript-world
// pipe with no functions returns the input unchanged -> 42

// ---- ANSWER ----
// pipe is reduce left to right, compose is reduceRight, both folding a value through a list of functions.
// They replace nested calls with a readable, named pipeline of steps.
