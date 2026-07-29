/* =============================================================
   07-Arrays / 01-array-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// Read the first, second and a far out-of-range index from an array, and show
// what JavaScript returns when the index does not exist.

// ---- EXPLANATION ----
// Array indexes start at 0, so the first element is fruitList[0].
// Accessing an index that doesn't exist does not throw an error - it just returns undefined.
// This is because an array is an object, and requesting a key that doesn't exist on an object gives undefined.
// Trap: getting undefined can make it seem like the code is fine, but on the next line
// calling undefined.toUpperCase() throws a TypeError - the error shows up late.
// So it's good practice to check the length before working with a large index.

// ---- CODE ----
const fruitList = ["apple", "banana", "mango"];

console.log("first item ->", fruitList[0]);
console.log("second item ->", fruitList[1]);
console.log("index 99 ->", fruitList[99]);
console.log("is index 99 undefined ->", fruitList[99] === undefined);

try {
  console.log(fruitList[99].toUpperCase());
} catch (err) {
  console.log("late error message ->", err.message);
}

// ---- OUTPUT ----
// first item -> apple
// second item -> banana
// index 99 -> undefined
// is index 99 undefined -> true
// late error message -> Cannot read properties of undefined (reading 'toUpperCase')

// ---- ANSWER ----
// An out-of-range index does not throw an error, it returns undefined.
// The error shows up later, when that undefined value is actually used.
