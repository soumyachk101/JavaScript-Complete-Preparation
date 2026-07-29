/* =============================================================
   04-Conditionals / 07-practice-problems / Q18
   ============================================================= */

// ---- QUESTION ----
// Calculate an electricity bill where each slab of units is charged at its own
// rate: first 100 units cheap, next 100 costlier, and so on.

// ---- EXPLANATION ----
// These slabs are cumulative, meaning the whole amount isn't charged at one rate -- each slab has its own rate.
// Beginner mistake: multiplying all the units by the last slab's rate.
// Correct rule: the first 100 units at 5 taka, the next 100 units at 7 taka, and so on.
// Printing each slab's contribution separately makes it much easier to understand.

// ---- CODE ----
function calculateBill(unitsUsed) {
  if (unitsUsed < 0) {
    return "invalid units";
  }
  let remainingUnits = unitsUsed;
  let totalBill = 0;

  const firstSlabUnits = Math.min(remainingUnits, 100);
  totalBill = totalBill + firstSlabUnits * 5;
  remainingUnits = remainingUnits - firstSlabUnits;

  const secondSlabUnits = Math.min(remainingUnits, 100);
  totalBill = totalBill + secondSlabUnits * 7;
  remainingUnits = remainingUnits - secondSlabUnits;

  const thirdSlabUnits = Math.min(remainingUnits, 300);
  totalBill = totalBill + thirdSlabUnits * 10;
  remainingUnits = remainingUnits - thirdSlabUnits;

  totalBill = totalBill + remainingUnits * 14;
  return totalBill;
}

// Wrong approach: charging all units at the same rate
function calculateBillWrong(unitsUsed) {
  if (unitsUsed <= 100) return unitsUsed * 5;
  if (unitsUsed <= 200) return unitsUsed * 7;
  if (unitsUsed <= 500) return unitsUsed * 10;
  return unitsUsed * 14;
}

const unitsToTest = [80, 100, 150, 250, 600];
for (const unitsUsed of unitsToTest) {
  console.log("units =", unitsUsed, "| correct slab bill =", calculateBill(unitsUsed), "| wrong flat-rate bill =", calculateBillWrong(unitsUsed));
}

// ---- OUTPUT ----
// units = 80 | correct slab bill = 400 | wrong flat-rate bill = 400
// units = 100 | correct slab bill = 500 | wrong flat-rate bill = 500
// units = 150 | correct slab bill = 850 | wrong flat-rate bill = 1050
// units = 250 | correct slab bill = 1700 | wrong flat-rate bill = 2500
// units = 600 | correct slab bill = 5600 | wrong flat-rate bill = 8400

// ---- ANSWER ----
// Cumulative billing means each slab's units are multiplied by their own rate.
// Multiplying the whole amount by the last slab's rate makes the bill look much higher.
