/* =============================================================
   07-Arrays / 08-practice-problems / Q04
   ============================================================= */

// ---- QUESTION ----
// Predict what this prints:
//   const queue = ["a", "b"];
//   const result = queue.push("c");
//   console.log(result);
// Is result the array ["a", "b", "c"], or something else? And what do
// pop(), shift() and unshift() each hand back?

// ---- EXPLANATION ----
// push() returns the new length of the array, not the array. So result is 3.
// unshift() also returns the new length. The two removers are the other way round:
// pop() and shift() return the element they took out, or undefined on an empty array.
// The memory aid: the methods that ADD give you a count, the methods that REMOVE
// give you the item.
// Trap: writing `const updated = list.push(item)` and then treating `updated` as an
// array. It is a number, so updated.map(...) throws "updated.map is not a function".

// ---- CODE ----
const queue = ["a", "b"];
console.log("Step 1 - queue before push ->", queue);

const pushResult = queue.push("c");
console.log("Step 2 - push('c') returned ->", pushResult, "(typeof " + typeof pushResult + ")");
console.log("Step 3 - queue after push ->", queue);

const unshiftResult = queue.unshift("start");
console.log("Step 4 - unshift('start') returned ->", unshiftResult);
console.log("Step 5 - queue after unshift ->", queue);

const popResult = queue.pop();
console.log("Step 6 - pop() returned the removed element ->", popResult);

const shiftResult = queue.shift();
console.log("Step 7 - shift() returned the removed element ->", shiftResult);
console.log("Step 8 - queue now ->", queue);

// Empty array: the removers give undefined instead of throwing.
const emptyList = [];
console.log("Step 9 - pop() on an empty array ->", emptyList.pop());
console.log("Step 10 - shift() on an empty array ->", emptyList.shift());

// The trap in action, caught so the file still exits cleanly:
try {
  const wrongUsage = ["a"].push("b");
  wrongUsage.map(function (currentItem) {
    return currentItem;
  });
} catch (err) {
  console.log("Step 11 - treating push's return as an array ->", err.message);
}

// The non-mutating alternative when you want a new array back:
const originalList = ["a", "b"];
const extendedList = [...originalList, "c"];
console.log("Step 12 - spread gives a new array ->", extendedList, "original ->", originalList);

// ---- OUTPUT ----
// Step 1 - queue before push -> [ 'a', 'b' ]
// Step 2 - push('c') returned -> 3 (typeof number)
// Step 3 - queue after push -> [ 'a', 'b', 'c' ]
// Step 4 - unshift('start') returned -> 4
// Step 5 - queue after unshift -> [ 'start', 'a', 'b', 'c' ]
// Step 6 - pop() returned the removed element -> c
// Step 7 - shift() returned the removed element -> start
// Step 8 - queue now -> [ 'a', 'b' ]
// Step 9 - pop() on an empty array -> undefined
// Step 10 - shift() on an empty array -> undefined
// Step 11 - treating push's return as an array -> wrongUsage.map is not a function
// Step 12 - spread gives a new array -> [ 'a', 'b', 'c' ] original -> [ 'a', 'b' ]

// ---- ANSWER ----
// push() and unshift() return the new length (a number); pop() and shift()
// return the removed element, or undefined when the array is empty.
