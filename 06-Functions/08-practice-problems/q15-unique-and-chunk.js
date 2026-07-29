/* =============================================================
   06-Functions / 08-practice-problems / Q15
   ============================================================= */

// ---- QUESTION ----
// Write a function that removes duplicate values from an array and another that
// splits an array into chunks of a given size.

// ---- BEKKHA (Bangla) ----
// Duplicate sorate `new Set()` sob theke lazy upay -- Set e duplicate thakte pare na,
// tarpor spread diye abar array banai.
// Chunk er jonno index `chunkSize` kore barai ar `slice()` diye tukro nei;
// slice er end index array length ceye boro hole automatic thamiye dey.
// Common bug: loop e `startIndex++` likhe fela -> overlapping chunk ar infinite-ish output.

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

// ---- UTTOR (short answer) ----
// Duplicate sorate Set + spread, chunk korte step-wise slice.
// Loop e chunkSize kore barate hobe, 1 kore noy.
