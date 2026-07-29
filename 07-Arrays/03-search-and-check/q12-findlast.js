/* =============================================================
   07-Arrays / 03-search-and-check / Q12
   ============================================================= */

// ---- QUESTION ----
// Use findLast() to get the most recent transaction that was a withdrawal, and
// compare it with what find() returns on the same array.

// ---- BEKKHA (Bangla) ----
// findLast() array-ke sesh theke shuru-r dike scan kore ar prothom match-er ELEMENT dey.
// Na pele undefined dey, thik find()-er moto - index chaile findLastIndex() lagbe.
// Chronological data-te (log, transaction, history) "sob sesher ta" ber korte eta perfect.
// Trap: age manush reverse().find() likhto, kintu reverse() original array bodle dey.
// findLast() original array-ke sposhto vabe unchanged rakhe, tai eta nirapod.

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

// ---- UTTOR (short answer) ----
// findLast() sesh theke khoje ar sob sesher matching element dey, na pele undefined.
// reverse().find()-er moto array mutate kore na, tai eta nirapod ar poriskar.
