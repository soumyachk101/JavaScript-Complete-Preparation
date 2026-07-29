/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q06
   ============================================================= */

// ---- QUESTION ----
// What is a synchronous callback, and how does Array.prototype.forEach prove that the callback runs immediately, in order?

// ---- EXPLANATION ----
// A synchronous callback means the callback runs immediately, in the same tick - no waiting.
// forEach calls the callback right away for every element, then moves to the next line.
// So the console.log after forEach always runs after all elements - this is guaranteed.
// Common bug: thinking forEach is async and awaiting it, or trying to return a
// value from forEach - forEach always returns undefined, use map if a value is needed.

// ---- CODE ----
const fruitList = ["apple", "banana", "mango"];

console.log("before forEach");
fruitList.forEach(function printFruit(fruitName) {
  console.log("processing fruit:", fruitName);
});
console.log("after forEach");

const forEachReturnValue = fruitList.forEach((fruitName) => fruitName.length);
console.log("forEach return value is always:", forEachReturnValue);

// synchronous means outer variables are already updated on the next line
let totalNameLength = 0;
fruitList.forEach((fruitName) => {
  totalNameLength += fruitName.length;
});
console.log("totalNameLength right after forEach:", totalNameLength);

// forEach cannot be stopped with break; return only skips one item
fruitList.forEach((fruitName) => {
  if (fruitName === "banana") {
    console.log("skipping banana with return");
    return;
  }
  console.log("kept fruit:", fruitName);
});

// ---- OUTPUT ----
// before forEach
// processing fruit: apple
// processing fruit: banana
// processing fruit: mango
// after forEach
// forEach return value is always: undefined
// totalNameLength right after forEach: 16
// kept fruit: apple
// skipping banana with return
// kept fruit: mango

// ---- ANSWER ----
// forEach's callback is synchronous - it runs immediately, in sequence.
// forEach always returns undefined, use map if you need a value.
