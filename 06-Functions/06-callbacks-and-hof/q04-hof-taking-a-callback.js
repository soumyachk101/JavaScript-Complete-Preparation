/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you write your own higher-order function that accepts a callback so the same loop can do different jobs?

// ---- BEKKHA (Bangla) ----
// Ekta HOF likhle "repeat kora" ba "loop chalano" part ek jaygay thake,
// ar protibar ki kaj hobe seta callback theke ase.
// Ei bhabe copy-paste kome jay ar test kora sohoj hoy.
// Common bug: callback ke validate na kore call kore fela - jodi keu string pathay
// tahole "is not a function" TypeError ase, tai typeof check kora bhalo.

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
// __OUTPUT__

// ---- UTTOR (short answer) ----
// HOF er bhitore loop thake, ar "ki korbe" ta callback bole dey.
// Ekta function diye onek rokom kaj kora jay.
