/* =============================================================
   05-Loops / 05-for-of-for-in / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you unpack the key and the value directly in the for...of header?

// ---- EXPLANATION ----
// Object.entries() gives an array of small [key, value] arrays.
// Instead of reading pair[0] and pair[1] by hand, array destructuring in the
// loop header names both parts at once: const [key, value] of entries.
// The names are yours to choose - the position decides what lands where.
// Real-world use: printing settings, building reports, walking config objects.

// ---- CODE ----
const monthlyExpenses = { rent: 12000, food: 4500, travel: 2200 };

for (const [expenseName, expenseAmount] of Object.entries(monthlyExpenses)) {
  console.log(expenseName, "costs", expenseAmount);
}

let totalExpense = 0;
for (const [, expenseAmount] of Object.entries(monthlyExpenses)) {
  totalExpense = totalExpense + expenseAmount;
}
console.log("total:", totalExpense);

// ---- OUTPUT ----
// rent costs 12000
// food costs 4500
// travel costs 2200
// total: 18700

// ---- ANSWER ----
// Use array destructuring in the header: for (const [key, value] of
// Object.entries(obj)). A hole like [, value] skips the key you do not need.
