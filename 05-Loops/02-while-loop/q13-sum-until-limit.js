/* =============================================================
   05-Loops / 02-while-loop / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you add numbers one by one and stop as soon as the running total
// passes a limit?

// ---- EXPLANATION ----
// The number of additions is not known in advance — it depends on the values
// themselves — so a while loop fits better than a for loop.
// Keep two pieces of state: the running total and the position in the list.
// The condition checks both that the total is still under the limit and that
// there are numbers left, otherwise the loop would read past the end.
// Real-world use: filling a shopping cart until a budget is reached.

// ---- CODE ----
const priceList = [40, 55, 30, 80, 25];
const spendingLimit = 100;

let runningTotal = 0;
let currentIndex = 0;

while (runningTotal <= spendingLimit && currentIndex < priceList.length) {
  runningTotal = runningTotal + priceList[currentIndex];
  console.log("added", priceList[currentIndex], "-> runningTotal =", runningTotal);
  currentIndex++;
}

console.log("numbers used:", currentIndex);
console.log("final total:", runningTotal);
console.log("limit passed:", runningTotal > spendingLimit);

// ---- OUTPUT ----
// added 40 -> runningTotal = 40
// added 55 -> runningTotal = 95
// added 30 -> runningTotal = 125
// numbers used: 3
// final total: 125
// limit passed: true

// ---- ANSWER ----
// Track the total in a variable and loop while the total is under the limit
// and elements remain; the loop stops on the pass that crosses the limit.
