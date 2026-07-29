/* =============================================================
   05-Loops / 01-for-loop / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you build a new array inside a for loop?

// ---- EXPLANATION ----
// Create the empty array OUTSIDE the loop, then push into it inside.
// Creating it inside would reset it every iteration, leaving only the last element.

// ---- CODE ----
const squareList = [];

for (let number = 1; number <= 5; number++) {
  squareList.push(number * number);
}

console.log("squareList:", squareList);
console.log("number of elements:", squareList.length);

// ---- OUTPUT ----
// squareList: [ 1, 4, 9, 16, 25 ]
// number of elements: 5

// ---- ANSWER ----
// Create the array outside the loop, push into it inside.
