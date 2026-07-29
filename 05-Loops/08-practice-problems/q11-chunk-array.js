/* =============================================================
   05-Loops / 08-practice-problems / Q11
   ============================================================= */

// ---- QUESTION ----
// Split an array into chunks of a given size.

// ---- EXPLANATION ----
// Make the loop's step chunkSize instead of 1, and use slice() each time
// to cut off a piece. slice(start, end) EXCLUDES end and automatically
// handles going past the array's length — so a smaller final chunk isn't a
// problem. Trap: chunkSize of 0 makes the step 0, causing an infinite loop,
// so add a guard.

// ---- CODE ----
function chunkArray(inputList, chunkSize) {
  if (chunkSize < 1) return [];
  const chunkList = [];
  for (let startIndex = 0; startIndex < inputList.length; startIndex += chunkSize) {
    chunkList.push(inputList.slice(startIndex, startIndex + chunkSize));
  }
  return chunkList;
}

const numberList = [1, 2, 3, 4, 5, 6, 7];

console.log("Size 3:", chunkArray(numberList, 3));
console.log("Size 2:", chunkArray(numberList, 2));
console.log("Size 0 (guard):", chunkArray(numberList, 0));

// ---- OUTPUT ----
// Size 3: [ [ 1, 2, 3 ], [ 4, 5, 6 ], [ 7 ] ]
// Size 2: [ [ 1, 2 ], [ 3, 4 ], [ 5, 6 ], [ 7 ] ]
// Size 0 (guard): []

// ---- ANSWER ----
// Make the loop's step chunkSize and cut pieces with slice(); guard against chunkSize 0.
