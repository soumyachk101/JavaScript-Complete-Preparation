/* =============================================================
   05-Loops / 08-practice-problems / Q20
   ============================================================= */

// ---- QUESTION ----
// Find the second largest number in an array without sorting.

// ---- EXPLANATION ----
// Keep two variables: largest and secondLargest, both starting at
// -Infinity. Big trap: DUPLICATES. In [9, 9, 5], the second largest should
// be 5, so skip when "current === largest". Another trap: sort() by
// default sorts as STRINGS, so sorting [10, 9] puts 10 first.

// ---- CODE ----
function findSecondLargest(inputList) {
  let largestNumber = -Infinity;
  let secondLargestNumber = -Infinity;
  for (const currentNumber of inputList) {
    if (currentNumber > largestNumber) {
      secondLargestNumber = largestNumber;
      largestNumber = currentNumber;
    } else if (currentNumber > secondLargestNumber && currentNumber !== largestNumber) {
      secondLargestNumber = currentNumber;
    }
  }
  return secondLargestNumber;
}

console.log("[4, 9, 2, 7] ->", findSecondLargest([4, 9, 2, 7]));
console.log("[9, 9, 5] ->", findSecondLargest([9, 9, 5]));
console.log("the default sort() trap:", [10, 9, 80].sort());
console.log("correct sort:", [10, 9, 80].sort((first, second) => first - second));

// ---- OUTPUT ----
// [4, 9, 2, 7] -> 7
// [9, 9, 5] -> 5
// the default sort() trap: [ 10, 80, 9 ]
// correct sort: [ 9, 10, 80 ]

// ---- ANSWER ----
// Keep two variables and skip duplicates; sort() compares as strings by default.
