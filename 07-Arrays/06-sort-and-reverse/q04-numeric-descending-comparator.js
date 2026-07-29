/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you sort numbers in descending (large to small) order, and what are
// two different ways to write that comparator?

// ---- BEKKHA (Bangla) ----
// Descending mane ascending-er ulto, tai subtraction-ta ulte dao:
// (secondNumber - firstNumber).
// Ekhon boro number-er khetre result negative hoy, tai boro-ta age boshe.
// Onno upay: ascending kore tarpor reverse - kintu ekta extra pass lage.
// Bhul kora common: descending vebe reverse-only kora, jodi list age theke
// sorted na thake tahole ta bhul answer dey.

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
// (auto)

// ---- UTTOR (short answer) ----
// Descending = sort((firstNumber, secondNumber) => secondNumber - firstNumber).
// Sudhu reverse() kora descending noy - unsorted list-e ta bhul result dey.
