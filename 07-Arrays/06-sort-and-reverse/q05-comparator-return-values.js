/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q05
   ============================================================= */

// ---- QUESTION ----
// What do the negative, zero, and positive return values of a sort comparator
// actually tell the sort algorithm to do?

// ---- EXPLANATION ----
// The comparator answers a "question": should firstItem come before secondItem?
// Negative return -> firstItem goes first.
// Zero return -> they're considered equal, no need to change their order.
// Positive return -> secondItem goes first.
// The biggest trap: returning true/false from the comparator.
// true becomes 1, false becomes 0, so "smaller" and "equal" get mixed up
// and the sort silently gives a wrong result - without any error.

// ---- CODE ----
function ascendingComparator(firstNumber, secondNumber) {
  return firstNumber - secondNumber;
}

console.log("Step 1 - compare(3, 9) ->", ascendingComparator(3, 9), "(negative: 3 goes first)");
console.log("Step 2 - compare(7, 7) ->", ascendingComparator(7, 7), "(zero: treated as equal)");
console.log("Step 3 - compare(9, 3) ->", ascendingComparator(9, 3), "(positive: 9 goes later)");

const ratingList = [4, 1, 5, 2, 3];
console.log("Step 4 - correct comparator ->", [...ratingList].sort(ascendingComparator));

const brokenSorted = [...ratingList].sort(function (firstRating, secondRating) {
  return firstRating > secondRating; // returns true/false -> 1/0, never negative
});
console.log("Step 5 - boolean comparator (unreliable) ->", brokenSorted);

// ---- OUTPUT ----
// Step 1 - compare(3, 9) -> -6 (negative: 3 goes first)
// Step 2 - compare(7, 7) -> 0 (zero: treated as equal)
// Step 3 - compare(9, 3) -> 6 (positive: 9 goes later)
// Step 4 - correct comparator -> [ 1, 2, 3, 4, 5 ]
// Step 5 - boolean comparator (unreliable) -> [ 4, 1, 5, 2, 3 ]

// ---- ANSWER ----
// Negative = firstItem goes first, 0 = equal, positive = secondItem goes first.
// Returning a boolean never produces a negative value, so the sort can end up wrong.
