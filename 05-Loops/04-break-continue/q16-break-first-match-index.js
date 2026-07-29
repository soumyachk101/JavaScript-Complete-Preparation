/* =============================================================
   05-Loops / 04-break-continue / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you find the first matching item and its index using break?

// ---- EXPLANATION ----
// Keep two variables outside the loop, one for the found value and one for its
// index. Walk the list, and the moment the test passes, store both and break.
// The break matters because there is no reason to scan the rest of the list once
// the first match is known, and it also protects the stored values from being
// overwritten by a later match.
// Real-world use: finding the first order above a threshold in a long list.

// ---- CODE ----
const orderAmountList = [120, 340, 90, 780, 410, 950];
let firstLargeAmount = null;
let firstLargeIndex = -1;

for (let currentIndex = 0; currentIndex < orderAmountList.length; currentIndex++) {
  console.log("checking amount:", orderAmountList[currentIndex]);

  if (orderAmountList[currentIndex] > 300) {
    firstLargeAmount = orderAmountList[currentIndex];
    firstLargeIndex = currentIndex;
    break;
  }
}

console.log("first amount above 300:", firstLargeAmount);
console.log("found at index:", firstLargeIndex);

// ---- OUTPUT ----
// checking amount: 120
// checking amount: 340
// first amount above 300: 340
// found at index: 1

// ---- ANSWER ----
// Store the value and the index inside the loop, then break so the scan stops
// at the first match instead of running to the end.
