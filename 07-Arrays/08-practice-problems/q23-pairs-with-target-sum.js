/* =============================================================
   07-Arrays / 08-practice-problems / Q23
   ============================================================= */

// ---- QUESTION ----
// Find every pair of elements in an array that adds up to a target sum, without
// reporting the same pair twice. For [1, 2, 3, 4, 5] and target 6, the answer is
// [1, 5] and [2, 4] - not also [5, 1] and [4, 2].

// ---- EXPLANATION ----
// The straightforward version uses two loops, but the inner one must start at
// firstIndex + 1, not at 0. Starting at 0 gives you every pair twice (once in each
// order) and also lets an element pair with itself.
// That one change is the whole trick: each unordered pair is visited exactly once,
// which is why the loop is O(n^2)/2 rather than O(n^2).
// Edge cases worth checking: an array shorter than 2 has no pairs at all, negative
// numbers work without any special handling, and duplicate values legitimately form
// separate pairs - [3, 3] with target 6 really is one valid pair of two elements.
// The hash-set version below is O(n) but reports pairs by value, so it collapses
// duplicates differently. Pick based on whether positions or values define a pair.

// ---- CODE ----
function pairsWithSum(numberList, targetSum) {
  const foundPairs = [];
  for (let firstIndex = 0; firstIndex < numberList.length; firstIndex++) {
    for (let secondIndex = firstIndex + 1; secondIndex < numberList.length; secondIndex++) {
      if (numberList[firstIndex] + numberList[secondIndex] === targetSum) {
        foundPairs.push([numberList[firstIndex], numberList[secondIndex]]);
      }
    }
  }
  return foundPairs;
}

const numbers = [1, 2, 3, 4, 5];
console.log("Step 1 - numbers ->", numbers, "target ->", 6);
console.log("Step 2 - pairs ->", JSON.stringify(pairsWithSum(numbers, 6)));

// What starting the inner loop at 0 would produce:
const duplicatedPairs = [];
for (let firstIndex = 0; firstIndex < numbers.length; firstIndex++) {
  for (let secondIndex = 0; secondIndex < numbers.length; secondIndex++) {
    if (firstIndex !== secondIndex && numbers[firstIndex] + numbers[secondIndex] === 6) {
      duplicatedPairs.push([numbers[firstIndex], numbers[secondIndex]]);
    }
  }
}
console.log("Step 3 - inner loop from 0 gives each pair twice ->", JSON.stringify(duplicatedPairs));

console.log("Step 4 - duplicates form a real pair, [3, 3] target 6 ->", JSON.stringify(pairsWithSum([3, 3], 6)));
console.log("Step 5 - negatives, [-2, 8, 4, 2] target 6 ->", JSON.stringify(pairsWithSum([-2, 8, 4, 2], 6)));
console.log("Step 6 - no pair adds up ->", JSON.stringify(pairsWithSum([1, 2], 100)));
console.log("Step 7 - single element ->", JSON.stringify(pairsWithSum([6], 6)));
console.log("Step 8 - empty array ->", JSON.stringify(pairsWithSum([], 6)));

// One-pass version: for each number, look for its complement among the numbers
// already seen. O(n) time, and it reports each distinct value pair once.
function pairsWithSumFast(numberList, targetSum) {
  const seenValues = new Set();
  const reportedPairs = new Set();
  const foundPairs = [];
  for (const currentNumber of numberList) {
    const complement = targetSum - currentNumber;
    const pairKey = Math.min(currentNumber, complement) + ":" + Math.max(currentNumber, complement);
    if (seenValues.has(complement) && !reportedPairs.has(pairKey)) {
      reportedPairs.add(pairKey);
      foundPairs.push([complement, currentNumber]);
    }
    seenValues.add(currentNumber);
  }
  return foundPairs;
}
console.log("Step 9 - one-pass version ->", JSON.stringify(pairsWithSumFast(numbers, 6)));
console.log("Step 10 - one-pass on repeated values [1, 5, 1, 5] ->", JSON.stringify(pairsWithSumFast([1, 5, 1, 5], 6)));

// ---- OUTPUT ----
// Step 1 - numbers -> [ 1, 2, 3, 4, 5 ] target -> 6
// Step 2 - pairs -> [[1,5],[2,4]]
// Step 3 - inner loop from 0 gives each pair twice -> [[1,5],[2,4],[4,2],[5,1]]
// Step 4 - duplicates form a real pair, [3, 3] target 6 -> [[3,3]]
// Step 5 - negatives, [-2, 8, 4, 2] target 6 -> [[-2,8],[4,2]]
// Step 6 - no pair adds up -> []
// Step 7 - single element -> []
// Step 8 - empty array -> []
// Step 9 - one-pass version -> [[2,4],[1,5]]
// Step 10 - one-pass on repeated values [1, 5, 1, 5] -> [[1,5]]

// ---- ANSWER ----
// Two loops with the inner one starting at firstIndex + 1 visits each unordered
// pair exactly once; a Set of already-seen values does it in one O(n) pass.
