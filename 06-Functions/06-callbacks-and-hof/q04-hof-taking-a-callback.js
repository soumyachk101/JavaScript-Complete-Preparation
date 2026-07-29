/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you write your own higher-order function that accepts a callback so the same loop can do different jobs?

// ---- EXPLANATION ----
// Writing a HOF keeps the "repeating" or "looping" part in one place,
// while what to do each time comes from the callback.
// This way, copy-pasting is reduced and testing becomes easier.
// Common bug: calling the callback without validating it - if someone passes a
// string, an "is not a function" TypeError appears, so a typeof check is a good idea.

// ---- CODE ----
function repeatTask(repeatCount, taskCallback) {
  if (typeof taskCallback !== "function") {
    throw new TypeError("repeatTask expects a callback function");
  }
  for (let currentRound = 1; currentRound <= repeatCount; currentRound += 1) {
    taskCallback(currentRound);
  }
}

repeatTask(3, function printRound(roundNumber) {
  console.log("round number:", roundNumber);
});

let runningTotal = 0;
repeatTask(4, (roundNumber) => {
  runningTotal += roundNumber;
});
console.log("runningTotal after 4 rounds:", runningTotal);

function calculateBill(priceList, discountCallback) {
  let totalPrice = 0;
  for (const singlePrice of priceList) {
    totalPrice += discountCallback(singlePrice);
  }
  return totalPrice;
}

const itemPriceList = [100, 250, 50];
console.log("no discount total:", calculateBill(itemPriceList, (price) => price));
console.log("ten percent off total:", calculateBill(itemPriceList, (price) => price * 0.9));

try {
  repeatTask(2, "not a function");
} catch (caughtError) {
  console.log("caught error:", caughtError.message);
}

// ---- OUTPUT ----
// round number: 1
// round number: 2
// round number: 3
// runningTotal after 4 rounds: 10
// no discount total: 400
// ten percent off total: 360
// caught error: repeatTask expects a callback function

// ---- ANSWER ----
// A HOF holds the loop inside, and the callback tells it "what to do".
// One function can do many different jobs this way.
