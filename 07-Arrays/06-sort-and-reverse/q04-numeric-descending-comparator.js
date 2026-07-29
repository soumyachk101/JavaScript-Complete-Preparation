/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you sort numbers in descending (large to small) order, and what are
// two different ways to write that comparator?

// ---- EXPLANATION ----
// Descending is the opposite of ascending, so flip the subtraction:
// (secondNumber - firstNumber).
// Now the result is negative for a larger number, so the larger one goes first.
// Alternative: sort ascending then reverse - but that requires an extra pass.
// A common mistake is thinking "reverse only" gives descending - if the list wasn't
// already sorted, that gives a wrong answer.

// ---- CODE ----
const priceList = [499, 120, 999, 75, 250];

console.log("Step 1 - original priceList ->", priceList);

const descendingPrices = [...priceList].sort(function (firstPrice, secondPrice) {
  return secondPrice - firstPrice;
});
console.log("Step 2 - descending comparator ->", descendingPrices);

const ascendingThenReversed = [...priceList]
  .sort(function (firstPrice, secondPrice) {
    return firstPrice - secondPrice;
  })
  .reverse();
console.log("Step 3 - ascending then reverse ->", ascendingThenReversed);

const reverseOnlyWrong = [...priceList].reverse();
console.log("Step 4 - reverse only (WRONG, not sorted) ->", reverseOnlyWrong);

console.log("Step 5 - top 3 costly items ->", descendingPrices.slice(0, 3));

// ---- OUTPUT ----
// Step 1 - original priceList -> [ 499, 120, 999, 75, 250 ]
// Step 2 - descending comparator -> [ 999, 499, 250, 120, 75 ]
// Step 3 - ascending then reverse -> [ 999, 499, 250, 120, 75 ]
// Step 4 - reverse only (WRONG, not sorted) -> [ 250, 75, 999, 120, 499 ]
// Step 5 - top 3 costly items -> [ 999, 499, 250 ]

// ---- ANSWER ----
// Descending = sort((firstNumber, secondNumber) => secondNumber - firstNumber).
// Just calling reverse() is not descending - on an unsorted list, it gives the wrong result.
