/* =============================================================
   02-DataTypes / 02-numbers / Q04
   ============================================================= */

// ---- QUESTION ----
// How should you handle money so floating point errors do not creep in?

// ---- EXPLANATION ----
// Store money in the smallest unit as an INTEGER - paise instead of rupees,
// cents instead of dollars - and divide by 100 only when displaying.
// Integers are exact in JavaScript up to 2^53, so all the arithmetic stays
// correct and only the final formatting touches decimals.

// ---- CODE ----
// Risky: adding rupee decimals directly
const riskyTotal = 0.1 + 0.2 + 0.3;
console.log("adding decimals:", riskyTotal);

// Safe: work in paise (integers)
const itemPricesInPaise = [10, 20, 30];
const totalInPaise = itemPricesInPaise.reduce((sum, price) => sum + price, 0);

console.log("total in paise:", totalInPaise);
console.log("displayed as rupees:", (totalInPaise / 100).toFixed(2));

// ---- OUTPUT ----
// adding decimals: 0.6000000000000001
// total in paise: 60
// displayed as rupees: 0.60

// ---- ANSWER ----
// Keep money as integers in the smallest unit and convert only when
// displaying.
