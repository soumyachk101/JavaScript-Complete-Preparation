/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q02
   ============================================================= */

// ---- QUESTION ----
// Destructure only the first two items out of a five item array and show that
// the remaining items are simply ignored, not lost from the original array.

// ---- BEKKHA (Bangla) ----
// Destructuring-e joto variable chao toto nao, baki gulo chup kore pore thake.
// JS kono error dey na, karon pattern-ta "at least" match korle-i cholbe.
// Eta khub kajer jokhon tomar sudhu top 2 ba first item dorkar.
// Trap: element gulo array theke muche jay na, sudhu tumi dhorcho na.

// ---- CODE ----
const monthlySalesReport = [1200, 950, 800, 640, 310];

console.log("Step 1 - full report:", monthlySalesReport);
console.log("Step 2 - total items:", monthlySalesReport.length);

const [topSeller, runnerUpSeller] = monthlySalesReport;
console.log("Step 3 - topSeller     :", topSeller);
console.log("Step 3 - runnerUpSeller:", runnerUpSeller);

// Sudhu prothom ta chai? Sudhu ekta variable dao.
const [highestSaleOnly] = monthlySalesReport;
console.log("Step 4 - highestSaleOnly:", highestSaleOnly);

console.log("Step 5 - array is still complete:", monthlySalesReport);
console.log("Step 5 - length still:", monthlySalesReport.length);

// ---- OUTPUT ----
// (auto)

// ---- UTTOR (short answer) ----
// Kom variable dile baki element gulo ignore hoy, error hoy na.
// Original array ojotha thake, kichu delete hoy na.
