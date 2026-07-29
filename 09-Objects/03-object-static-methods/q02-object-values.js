/* =============================================================
   09-Objects / 03-object-static-methods / Q02
   ============================================================= */

// ---- QUESTION ----
// How does Object.values() help when you only care about the data, not the key names?

// ---- BEKKHA (Bangla) ----
// Object.values(obj) sudhu value gulor array dey, key gulo bad.
// Tai total, average, max ber korte hole eta shob cheye sohoj rasta.
// Order Object.keys()-er sathe hubohu meleche - tai index diye milano jay.
// Value gulo reference-e ashe, mane bhitorer object copy hoy na.

// ---- CODE ----
const monthlyExpense = {
  rent: 12000,
  food: 6000,
  travel: 2500,
};

const expenseValues = Object.values(monthlyExpense);
console.log("values =", expenseValues);
console.log("total kharoch =", expenseValues.reduce((sum, amount) => sum + amount, 0));
console.log("sob cheye beshi =", Math.max(...expenseValues));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Object.values sudhu value-r array dey, tai sum/max-er kaj sohoj hoy.
