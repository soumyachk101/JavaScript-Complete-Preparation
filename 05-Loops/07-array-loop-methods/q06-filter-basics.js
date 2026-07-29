/* =============================================================
   05-Loops / 07-array-loop-methods / Q06
   ============================================================= */

// ---- QUESTION ----
// How does filter decide which elements to keep?

// ---- EXPLANATION ----
// filter runs the callback for every element and treats the callback's
// return value as TRUTHY/FALSY. If truthy, the element is kept; if falsy,
// it's dropped. Trap: the callback must return a boolean — returning
// nothing makes everything falsy, giving an empty array. filter can shrink
// the length, map cannot.

// ---- CODE ----
const numberList = [12, 7, 40, 3, 25];

const bigNumberList = numberList.filter((currentNumber) => currentNumber > 10);
const emptyList = numberList.filter((currentNumber) => {
  currentNumber > 10;             // no return -> everything falsy
});

console.log("bigger than 10:", bigNumberList);
console.log("forgot to return:", emptyList);
console.log("original stays:", numberList);

// ---- OUTPUT ----
// bigger than 10: [ 12, 40, 25 ]
// forgot to return: []
// original stays: [ 12, 7, 40, 3, 25 ]

// ---- ANSWER ----
// filter = keep it if the condition is true. Don't forget to return a boolean from the callback.
