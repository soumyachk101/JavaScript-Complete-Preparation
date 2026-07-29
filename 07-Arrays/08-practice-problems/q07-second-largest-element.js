/* =============================================================
   07-Arrays / 08-practice-problems / Q07
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns the second largest number in an array.
// Duplicates of the largest value must not count as the second largest, and an
// array with fewer than two distinct values has no answer at all.

// ---- EXPLANATION ----
// The naive fix is "sort descending and take index 1", but on [9, 9, 4] that
// returns 9 again, because index 1 is just another copy of the maximum.
// So dedupe first: a Set keeps only distinct values, then sort what is left.
// Edge case: after deduping, an array like [7, 7, 7] has a single distinct value,
// and an empty array has none - in both cases there is no second largest, so we
// return null rather than undefined-by-accident or a misleading number.
// Sorting is O(n log n); a single pass tracking the top two values would be O(n),
// but for teaching code the deduped sort is far easier to read and verify.

// ---- CODE ----
function secondLargest(numberList) {
  const distinctDescending = [...new Set(numberList)].sort(function (firstNumber, secondNumber) {
    return secondNumber - firstNumber;
  });

  if (distinctDescending.length < 2) {
    return null;
  }
  return distinctDescending[1];
}

const plainList = [3, 41, 8, 12, 27];
console.log("Step 1 - plain list ->", plainList, "second largest ->", secondLargest(plainList));

const withDuplicateMax = [9, 9, 4, 1];
console.log("Step 2 - duplicate maximum ->", withDuplicateMax, "second largest ->", secondLargest(withDuplicateMax));

const negativeList = [-5, -2, -9];
console.log("Step 3 - negatives ->", negativeList, "second largest ->", secondLargest(negativeList));

const allSame = [7, 7, 7];
console.log("Step 4 - all identical ->", allSame, "second largest ->", secondLargest(allSame));

const tooShort = [42];
console.log("Step 5 - only one element ->", tooShort, "second largest ->", secondLargest(tooShort));

console.log("Step 6 - empty array -> [] second largest ->", secondLargest([]));

// The same job in one pass, for comparison:
function secondLargestOnePass(numberList) {
  let largest = -Infinity;
  let runnerUp = -Infinity;
  for (const currentNumber of numberList) {
    if (currentNumber > largest) {
      runnerUp = largest;
      largest = currentNumber;
    } else if (currentNumber > runnerUp && currentNumber < largest) {
      runnerUp = currentNumber;
    }
  }
  return runnerUp === -Infinity ? null : runnerUp;
}
console.log("Step 7 - one-pass version on [9, 9, 4, 1] ->", secondLargestOnePass(withDuplicateMax));

// ---- OUTPUT ----
// Step 1 - plain list -> [ 3, 41, 8, 12, 27 ] second largest -> 27
// Step 2 - duplicate maximum -> [ 9, 9, 4, 1 ] second largest -> 4
// Step 3 - negatives -> [ -5, -2, -9 ] second largest -> -5
// Step 4 - all identical -> [ 7, 7, 7 ] second largest -> null
// Step 5 - only one element -> [ 42 ] second largest -> null
// Step 6 - empty array -> [] second largest -> null
// Step 7 - one-pass version on [9, 9, 4, 1] -> 4

// ---- ANSWER ----
// Dedupe with a Set, sort descending, take index 1, and return null when fewer
// than two distinct values exist.
