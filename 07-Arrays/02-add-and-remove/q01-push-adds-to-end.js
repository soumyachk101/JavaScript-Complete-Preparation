/* =============================================================
   07-Arrays / 02-add-and-remove / Q01
   ============================================================= */

// ---- QUESTION ----
// Create an array of fruits, add one more fruit to the end using push(),
// and show both the updated array and the value that push() returns.

// ---- EXPLANATION ----
// push() places a new item at the end of the array, and it does not return the array.
// push() returns the new length (i.e. how many items there are now), a number.
// Beginners often mistakenly write: fruitList = fruitList.push("mango")
// which turns fruitList into a number instead of an array - this is a big trap.
// push() mutates the original array, so there's no need to assign the result separately.

// ---- CODE ----
const fruitList = ["apple", "banana"];
console.log("Start fruitList ->", fruitList);

const newLength = fruitList.push("mango");

console.log("push() returned ->", newLength);
console.log("After push fruitList ->", fruitList);
console.log("fruitList.length ->", fruitList.length);

// ---- OUTPUT ----
// Start fruitList -> [ 'apple', 'banana' ]
// push() returned -> 3
// After push fruitList -> [ 'apple', 'banana', 'mango' ]
// fruitList.length -> 3

// ---- ANSWER ----
// push() adds to the end and returns the new length, not the array.
// So never assign the result of push() back into the original array variable.
