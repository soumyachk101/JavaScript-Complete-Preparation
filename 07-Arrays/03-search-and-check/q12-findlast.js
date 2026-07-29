/* =============================================================
   07-Arrays / 03-search-and-check / Q12
   ============================================================= */

// ---- QUESTION ----
// Use findLast() to get the most recent transaction that was a withdrawal, and
// compare it with what find() returns on the same array.

// ---- EXPLANATION ----
// findLast() scans the array from the end toward the beginning and returns the first match's ELEMENT.
// If not found it returns undefined, just like find() - if you need the index, use findLastIndex().
// For chronological data (logs, transactions, history), this is perfect for finding "the most recent one".
// Trap: people used to write reverse().find(), but reverse() mutates the original array.
// findLast() explicitly leaves the original array unchanged, so it's safer.

// ---- CODE ----
const transactionHistory = [
  { day: 1, kind: "deposit", amount: 5000 },
  { day: 2, kind: "withdrawal", amount: 1200 },
  { day: 3, kind: "deposit", amount: 800 },
  { day: 4, kind: "withdrawal", amount: 2500 },
  { day: 5, kind: "deposit", amount: 300 },
];

console.log("Step 1 - transaction count:", transactionHistory.length);

const firstWithdrawal = transactionHistory.find((entry) => entry.kind === "withdrawal");
console.log("Step 2 - first withdrawal:", firstWithdrawal);

const latestWithdrawal = transactionHistory.findLast((entry) => entry.kind === "withdrawal");
console.log("Step 3 - latest withdrawal:", latestWithdrawal);

const latestRefund = transactionHistory.findLast((entry) => entry.kind === "refund");
console.log("Step 4 - latest refund (none exist):", latestRefund);

const latestBigAmount = transactionHistory.findLast((entry) => entry.amount >= 1000);
console.log("Step 5 - latest transaction of 1000 or more:", latestBigAmount.day);

const copyForReverse = [...transactionHistory];
const viaReverse = copyForReverse.reverse().find((entry) => entry.kind === "withdrawal");
console.log("Step 6 - same answer via reverse().find():", viaReverse.day);
console.log("Step 7 - but the copy got mutated, first day is now:", copyForReverse[0].day);
console.log("Step 8 - original array untouched, first day:", transactionHistory[0].day);

// ---- OUTPUT ----
// Step 1 - transaction count: 5
// Step 2 - first withdrawal: { day: 2, kind: 'withdrawal', amount: 1200 }
// Step 3 - latest withdrawal: { day: 4, kind: 'withdrawal', amount: 2500 }
// Step 4 - latest refund (none exist): undefined
// Step 5 - latest transaction of 1000 or more: 4
// Step 6 - same answer via reverse().find(): 4
// Step 7 - but the copy got mutated, first day is now: 5
// Step 8 - original array untouched, first day: 1

// ---- ANSWER ----
// findLast() searches from the end and gives the last matching element, or undefined if not found.
// Unlike reverse().find(), it does not mutate the array, so it's safer and cleaner.
