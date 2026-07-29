/* =============================================================
   05-Loops / 07-array-loop-methods / Q04
   ============================================================= */

// ---- QUESTION ----
// Why does map sometimes give an array full of undefined?

// ---- EXPLANATION ----
// When you use curly braces { } with an arrow function, it becomes a BLOCK
// body, and return doesn't happen automatically — you have to write it
// yourself. Without braces (concise body), the value is returned
// automatically. Forgetting return with braces makes map fill every slot
// with undefined. This is the most common map bug for beginners.

// ---- CODE ----
const numberList = [1, 2, 3];

const brokenResultList = numberList.map((currentNumber) => {
  currentNumber * 2;              // no return -> undefined
});

const fixedResultList = numberList.map((currentNumber) => {
  return currentNumber * 2;       // return present -> correct
});

const shortResultList = numberList.map((currentNumber) => currentNumber * 2);

console.log("braces but no return:", brokenResultList);
console.log("braces with return:", fixedResultList);
console.log("no braces (concise):", shortResultList);

// ---- OUTPUT ----
// braces but no return: [ undefined, undefined, undefined ]
// braces with return: [ 2, 4, 6 ]
// no braces (concise): [ 2, 4, 6 ]

// ---- ANSWER ----
// With braces in map, you must write return, otherwise the whole array becomes undefined.
