/* =============================================================
   06-Functions / 01-function-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// What is an anonymous function and where is it normally used?

// ---- EXPLANATION ----
// An anonymous function is a function without a name - `function () {}`.
// It is usually passed as a callback, like in map/filter/setTimeout.
// For one-off small tasks, there's no need to give it a name.
// Downside: the stack trace won't show a name, making debugging a bit harder.
// When assigned to a variable, JavaScript uses the variable's name as the function's name.

// ---- CODE ----
const numberList = [4, 9, 16];

const doubledList = numberList.map(function (currentNumber) {
  return currentNumber * 2;
});

console.log("anonymous inside map ->", doubledList);

const anonymousInVariable = function (userName) {
  return "Hello " + userName;
};

console.log("call ->", anonymousInVariable("Soumya"));
console.log("inferred name ->", anonymousInVariable.name);

setTimeout(function () {
  console.log("setTimeout anonymous callback ran");
}, 0);

// ---- OUTPUT ----
// anonymous inside map -> [ 8, 18, 32 ]
// call -> Hello Soumya
// inferred name -> anonymousInVariable
// setTimeout anonymous callback ran

// ---- ANSWER ----
// A function without a name is anonymous, mostly used as a callback.
