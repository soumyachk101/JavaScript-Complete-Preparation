/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q05
   ============================================================= */

// ---- QUESTION ----
// What do the negative, zero, and positive return values of a sort comparator
// actually tell the sort algorithm to do?

// ---- BEKKHA (Bangla) ----
// Comparator ekta "question" er answer dey: firstItem ki secondItem-er age boshbe?
// Negative return -> firstItem age boshbe.
// Zero return -> dujon-i sman, order poriborton korar dorkar nei.
// Positive return -> secondItem age boshbe.
// Sob theke boro trap: comparator theke true/false return kora.
// true -> 1 hoye jay, false -> 0 hoye jay, tai "chhoto" ar "sman" gulie jay
// ebong sort silently bhul result dey - kono error-o hoy na.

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
// (auto)

// ---- UTTOR (short answer) ----
// Negative = firstItem age, 0 = sman, positive = secondItem age.
// Boolean return korle negative kokhono ase na, tai sort bhul hote pare.
