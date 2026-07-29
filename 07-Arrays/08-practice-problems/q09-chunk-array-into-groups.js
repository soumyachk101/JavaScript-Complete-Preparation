/* =============================================================
   07-Arrays / 08-practice-problems / Q09
   ============================================================= */

// ---- QUESTION ----
// Split an array into groups of size n - for example [1,2,3,4,5] with n = 2
// becomes [[1,2],[3,4],[5]]. The final group is allowed to be short.

// ---- EXPLANATION ----
// Walk the array in steps of n and slice(index, index + n) each time.
// slice never complains about running past the end, it just returns whatever is
// left, which is exactly why the remainder group needs no special-case code.
// Edge case: a chunk size of 0 or a negative size would make the loop step by 0
// and spin forever, so validate the size before looping.
// This is what pagination, batch API calls and grid layouts are all built on.

// ---- CODE ----
function chunkArray(itemList, chunkSize) {
  if (!Number.isInteger(chunkSize) || chunkSize < 1) {
    return [];
  }
  const chunks = [];
  for (let index = 0; index < itemList.length; index += chunkSize) {
    chunks.push(itemList.slice(index, index + chunkSize));
  }
  return chunks;
}

const numbers = [1, 2, 3, 4, 5];
console.log("Step 1 - original ->", numbers);
console.log("Step 2 - chunk size 2, last group is short ->", chunkArray(numbers, 2));

const sixItems = [1, 2, 3, 4, 5, 6];
console.log("Step 3 - chunk size 3, divides evenly ->", chunkArray(sixItems, 3));

console.log("Step 4 - chunk size larger than the array ->", chunkArray(numbers, 10));
console.log("Step 5 - chunk size 1 ->", chunkArray(numbers, 1));
console.log("Step 6 - empty array ->", chunkArray([], 3));
console.log("Step 7 - invalid chunk size 0 ->", chunkArray(numbers, 0));

const names = ["Riya", "Arjun", "Meera", "Kabir", "Zoya"];
console.log("Step 8 - names in rows of 2 ->", chunkArray(names, 2));

// Same result written declaratively, if you prefer it:
function chunkWithFrom(itemList, chunkSize) {
  const groupCount = Math.ceil(itemList.length / chunkSize);
  return Array.from({ length: groupCount }, function (unusedValue, groupIndex) {
    return itemList.slice(groupIndex * chunkSize, groupIndex * chunkSize + chunkSize);
  });
}
console.log("Step 9 - Array.from version ->", chunkWithFrom(numbers, 2));

// ---- OUTPUT ----
// Step 1 - original -> [ 1, 2, 3, 4, 5 ]
// Step 2 - chunk size 2, last group is short -> [ [ 1, 2 ], [ 3, 4 ], [ 5 ] ]
// Step 3 - chunk size 3, divides evenly -> [ [ 1, 2, 3 ], [ 4, 5, 6 ] ]
// Step 4 - chunk size larger than the array -> [ [ 1, 2, 3, 4, 5 ] ]
// Step 5 - chunk size 1 -> [ [ 1 ], [ 2 ], [ 3 ], [ 4 ], [ 5 ] ]
// Step 6 - empty array -> []
// Step 7 - invalid chunk size 0 -> []
// Step 8 - names in rows of 2 -> [ [ 'Riya', 'Arjun' ], [ 'Meera', 'Kabir' ], [ 'Zoya' ] ]
// Step 9 - Array.from version -> [ [ 1, 2 ], [ 3, 4 ], [ 5 ] ]

// ---- ANSWER ----
// Loop index from 0 in steps of n and push list.slice(index, index + n).
// slice clamps at the end, so the short remainder group comes out for free.
