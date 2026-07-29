/* =============================================================
   05-Loops / 06-nested-loops / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you find every pair in an array that adds up to a target using nested
// loops?

// ---- EXPLANATION ----
// The straightforward answer is to compare every element with every element
// that comes after it, which is exactly what a nested loop does.
// The inner loop starts at secondIndex = firstIndex + 1 so a value is never
// paired with itself and the same pair is never reported twice in reverse.
// This does roughly n * n / 2 comparisons, which is O(n squared): fine for a
// small array, but it grows very fast once the array gets large.

// ---- CODE ----
const numberList = [2, 4, 3, 7, 5, 1];
const targetSum = 9;
let comparisonCount = 0;

for (let firstIndex = 0; firstIndex < numberList.length; firstIndex++) {
  for (let secondIndex = firstIndex + 1; secondIndex < numberList.length; secondIndex++) {
    comparisonCount++;
    if (numberList[firstIndex] + numberList[secondIndex] === targetSum) {
      console.log("pair found:", numberList[firstIndex], "+", numberList[secondIndex]);
    }
  }
}

console.log("comparisons made:", comparisonCount);

// ---- OUTPUT ----
// pair found: 2 + 7
// pair found: 4 + 5
// comparisons made: 15

// ---- ANSWER ----
// Run an outer loop over each element and an inner loop over the elements after
// it; this checks every pair once and costs O(n squared) comparisons.
