/* =============================================================
   06-Functions / 08-practice-problems / Q15
   ============================================================= */

// ---- QUESTION ----
// Write a function that removes duplicate values from an array and another that
// splits an array into chunks of a given size.

// ---- EXPLANATION ----
// `new Set()` is the laziest way to remove duplicates -- a Set can't hold
// duplicates, then spread rebuilds it into an array.
// For chunking, the index is increased by `chunkSize` each time and pieces are
// taken with `slice()`; if slice's end index exceeds the array length, it stops automatically.
// Common bug: writing `startIndex++` in the loop -> overlapping chunks and an almost-infinite output.

// ---- CODE ----
function removeDuplicates(itemList) {
  return [...new Set(itemList)];
}

function chunkArray(itemList, chunkSize) {
  const chunkedList = [];
  for (let startIndex = 0; startIndex < itemList.length; startIndex += chunkSize) {
    chunkedList.push(itemList.slice(startIndex, startIndex + chunkSize));
  }
  return chunkedList;
}

console.log("unique numbers ->", removeDuplicates([1, 2, 2, 3, 3, 3, 4]));
console.log("unique words ->", removeDuplicates(["dhaka", "dhaka", "kolkata"]));
console.log("chunks of 3 ->", chunkArray([1, 2, 3, 4, 5, 6, 7, 8], 3));
console.log("chunk bigger than array ->", chunkArray(["a", "b", "c"], 5));

// ---- OUTPUT ----
// unique numbers -> [ 1, 2, 3, 4 ]
// unique words -> [ 'dhaka', 'kolkata' ]
// chunks of 3 -> [ [ 1, 2, 3 ], [ 4, 5, 6 ], [ 7, 8 ] ]
// chunk bigger than array -> [ [ 'a', 'b', 'c' ] ]

// ---- ANSWER ----
// Use Set + spread to remove duplicates, use step-wise slice to chunk.
// The loop must increase by chunkSize, not by 1.
