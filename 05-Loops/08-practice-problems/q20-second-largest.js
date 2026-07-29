/* =============================================================
   05-Loops / 08-practice-problems / Q20
   ============================================================= */

// ---- QUESTION ----
// Find the second largest number in an array without sorting.

// ---- BEKKHA (Bangla) ----
// Duita variable rakho: largest ar secondLargest, dutoi -Infinity theke
// suru. Boro trap: DUPLICATE. [9, 9, 5]-e second largest 5 hoya uchit,
// tai "current === largest" hole skip koro. Aro ekta trap: sort() diye
// korle default sort STRING hisebe kore, tai [10, 9] sort korle 10 age
// ashe.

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
console.log("Default sort-er trap:", [10, 9, 80].sort());
console.log("Sothik sort:", [10, 9, 80].sort((first, second) => first - second));

// ---- OUTPUT ----
// [4, 9, 2, 7] -> 7
// [9, 9, 5] -> 5
// Default sort-er trap: [ 10, 80, 9 ]
// Sothik sort: [ 9, 10, 80 ]

// ---- UTTOR (short answer) ----
// Duita variable rakho ar duplicate skip koro; sort() default-e string compare kore.
