/* =============================================================
   04-Conditionals / 07-practice-problems / Q18
   ============================================================= */

// ---- QUESTION ----
// Calculate an electricity bill where each slab of units is charged at its own
// rate: first 100 units cheap, next 100 costlier, and so on.

// ---- BEKKHA (Bangla) ----
// Ei slab cumulative, mane pura amount ek rate-e noy -- prottek slab alada rate.
// Beginner bhul: sob unit-ke sesh slab-er rate diye guna kore dey.
// Thik niyom: prothom 100 unit 5 taka, porer 100 unit 7 taka, evabe.
// Prottek slab-er contribution alada print korle bujha onek sohoj hoy.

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

// Bhul poddhoti: sob unit ek-i rate-e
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

// ---- UTTOR (short answer) ----
// Slab bill cumulative: prottek slab-er unit take tar nijer rate diye guno.
// Pura amount sesh slab-er rate diye guna korle bill onek beshi dekhabe.
