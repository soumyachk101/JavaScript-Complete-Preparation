/* =============================================================
   04-Conditionals / 07-practice-problems / Q19
   ============================================================= */

// ---- QUESTION ----
// Compute income tax using progressive slabs: nothing up to 250000, 5 percent up
// to 500000, 20 percent up to 1000000 and 30 percent above that.

// ---- EXPLANATION ----
// Progressive tax means each portion of the income is taxed at a different rate.
// An income of 12 lakh doesn't mean the whole 12 lakh gets taxed at 30 percent, only the portion above that slab.
// For each slab, figure out how much income falls into it and add up the tax.
// This pattern is the same as an electricity bill's slabs, just different numbers.

// ---- CODE ----
function calculateTax(annualIncome) {
  if (annualIncome < 0) {
    return "invalid income";
  }
  let remainingIncome = annualIncome;
  let totalTax = 0;

  const freeSlab = Math.min(remainingIncome, 250000);
  remainingIncome = remainingIncome - freeSlab;

  const fivePercentSlab = Math.min(remainingIncome, 250000);
  totalTax = totalTax + fivePercentSlab * 0.05;
  remainingIncome = remainingIncome - fivePercentSlab;

  const twentyPercentSlab = Math.min(remainingIncome, 500000);
  totalTax = totalTax + twentyPercentSlab * 0.2;
  remainingIncome = remainingIncome - twentyPercentSlab;

  totalTax = totalTax + remainingIncome * 0.3;
  return totalTax;
}

const incomesToTest = [200000, 400000, 750000, 1200000];
for (const annualIncome of incomesToTest) {
  const taxAmount = calculateTax(annualIncome);
  const effectiveRate = annualIncome === 0 ? 0 : (taxAmount / annualIncome) * 100;
  console.log("income =", annualIncome, "| tax =", taxAmount.toFixed(2), "| effective rate =", effectiveRate.toFixed(2) + "%");
}

// ---- OUTPUT ----
// income = 200000 | tax = 0.00 | effective rate = 0.00%
// income = 400000 | tax = 7500.00 | effective rate = 1.88%
// income = 750000 | tax = 62500.00 | effective rate = 8.33%
// income = 1200000 | tax = 172500.00 | effective rate = 14.37%

// ---- ANSWER ----
// In progressive tax, each slab's portion is taxed at its own rate.
// So the effective rate is always lower than the last slab's rate.
