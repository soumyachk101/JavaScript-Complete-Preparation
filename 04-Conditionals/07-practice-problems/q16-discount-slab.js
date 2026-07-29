/* =============================================================
   04-Conditionals / 07-practice-problems / Q16
   ============================================================= */

// ---- QUESTION ----
// Apply a discount slab to a purchase amount: 0 percent below 1000, 5 percent
// from 1000, 10 percent from 5000 and 20 percent from 10000.

// ---- EXPLANATION ----
// A slab means a range, so the if / else if chain must be written from largest to smallest.
// Writing it in reverse order would give even 15000 taka a 5 percent discount, a classic bug.
// Printing the discount and final amount separately helps a student understand it.
// Printing with toFixed(2) keeps the decimals predictable.

// ---- CODE ----
function findDiscountPercent(totalPurchaseAmount) {
  if (totalPurchaseAmount >= 10000) return 20;
  if (totalPurchaseAmount >= 5000) return 10;
  if (totalPurchaseAmount >= 1000) return 5;
  return 0;
}

const amountsToTest = [500, 1000, 4999, 5000, 9999, 15000];
for (const totalPurchaseAmount of amountsToTest) {
  const discountPercent = findDiscountPercent(totalPurchaseAmount);
  const discountAmount = (totalPurchaseAmount * discountPercent) / 100;
  const payableAmount = totalPurchaseAmount - discountAmount;
  console.log(
    "amount =", totalPurchaseAmount,
    "| discount =", discountPercent + "%",
    "=", discountAmount.toFixed(2),
    "| payable =", payableAmount.toFixed(2)
  );
}

// ---- OUTPUT ----
// amount = 500 | discount = 0% = 0.00 | payable = 500.00
// amount = 1000 | discount = 5% = 50.00 | payable = 950.00
// amount = 4999 | discount = 5% = 249.95 | payable = 4749.05
// amount = 5000 | discount = 10% = 500.00 | payable = 4500.00
// amount = 9999 | discount = 10% = 999.90 | payable = 8999.10
// amount = 15000 | discount = 20% = 3000.00 | payable = 12000.00

// ---- ANSWER ----
// Write a slab chain from largest to smallest, otherwise a larger amount would get a smaller discount.
