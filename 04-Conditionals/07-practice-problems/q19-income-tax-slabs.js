/* =============================================================
   04-Conditionals / 07-practice-problems / Q19
   ============================================================= */

// ---- QUESTION ----
// Compute income tax using progressive slabs: nothing up to 250000, 5 percent up
// to 500000, 20 percent up to 1000000 and 30 percent above that.

// ---- BEKKHA (Bangla) ----
// Progressive tax mane income-er prottek ongsho alada rate-e tax hoy.
// 12 lakh income mane pura 12 lakh-e 30 percent noy, sudhu upor-er ongsho-e.
// Prottek slab-er jonno kotota income pore ache seta ber kore tax jodo koro.
// Ei pattern electricity bill-er slab-er ek-i, sudhu number alada.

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
// income = 1200000 | tax = 172500.00 | effective rate = 14.38%

// ---- UTTOR (short answer) ----
// Progressive tax-e prottek slab-er ongsho tar nijer rate-e tax hoy.
// Tai effective rate sob somoy sesh slab-er rate theke kom hoy.
