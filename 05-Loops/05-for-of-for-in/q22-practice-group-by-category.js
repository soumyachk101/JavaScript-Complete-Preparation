/* =============================================================
   05-Loops / 05-for-of-for-in / Q22  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Group a list of records into an object keyed by category, then print how
// many records each category holds.

// ---- EXPLANATION ----
// Grouping is a one-pass job: loop the records with for...of, destructure the
// fields you need, and push each record into a bucket named after its key.
// The bucket may not exist yet on the first record of a category, so create an
// empty array first - the ??= operator does that in one short line.
// Reading the result back is a second for...of over Object.entries().

// ---- CODE ----
const expenseRecords = [
  { title: "Bus pass", category: "travel", amount: 900 },
  { title: "Groceries", category: "food", amount: 3200 },
  { title: "Taxi", category: "travel", amount: 450 },
  { title: "Coffee", category: "food", amount: 260 },
  { title: "Notebook", category: "study", amount: 120 }
];

const recordsByCategory = {};
for (const expenseRecord of expenseRecords) {
  const { category } = expenseRecord;
  recordsByCategory[category] ??= [];
  recordsByCategory[category].push(expenseRecord);
}

for (const [categoryName, categoryRecords] of Object.entries(recordsByCategory)) {
  let categoryTotal = 0;
  const titleList = [];
  for (const { title, amount } of categoryRecords) {
    categoryTotal = categoryTotal + amount;
    titleList.push(title);
  }
  console.log(
    categoryName + ": " + categoryRecords.length + " items, total " +
      categoryTotal + " (" + titleList.join(", ") + ")"
  );
}

// ---- OUTPUT ----
// travel: 2 items, total 1350 (Bus pass, Taxi)
// food: 2 items, total 3460 (Groceries, Coffee)
// study: 1 items, total 120 (Notebook)

// ---- ANSWER ----
// Loop the records once with for...of, create the bucket with
// result[key] ??= [] and push, then read it back with Object.entries().
