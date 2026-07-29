/* =============================================================
   09-Objects / 03-object-static-methods / Q02
   ============================================================= */

// ---- QUESTION ----
// How does Object.values() help when you only care about the data, not the key names?

// ---- EXPLANATION ----
// Object.values(obj) gives an array of just the values, no keys.
// So for computing a total, average, or max, this is the easiest route.
// The order matches Object.keys() exactly, so you can line them up by index.
// The values come by reference, meaning inner objects aren't copied.

// ---- CODE ----
const monthlyExpense = {
  rent: 12000,
  food: 6000,
  travel: 2500,
};

const expenseValues = Object.values(monthlyExpense);
console.log("values =", expenseValues);
console.log("total expense =", expenseValues.reduce((sum, amount) => sum + amount, 0));
console.log("highest =", Math.max(...expenseValues));

// ---- OUTPUT ----
// values = [ 12000, 6000, 2500 ]
// total expense = 20500
// highest = 12000

// ---- ANSWER ----
// Object.values gives just an array of values, making sum/max operations easy.
