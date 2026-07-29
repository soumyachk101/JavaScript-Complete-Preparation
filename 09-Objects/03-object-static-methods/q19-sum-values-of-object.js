/* =============================================================
   09-Objects / 03-object-static-methods / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you total up all numeric values stored in an object?

// ---- BEKKHA (Bangla) ----
// Object.values() diye value-r array nao, tarpor reduce diye jog koro.
// reduce-er initial value 0 dewa jorulo - na dile khali object-e TypeError hoy.
// Value gulo number kina check na korle "10" + 5 hoye string concat hoye jete pare.
// Tai filter kore sudhu number rakhai nirapod.

// ---- CODE ----
const cartPrices = { pen: 20, notebook: 150, bag: 899 };
const totalPrice = Object.values(cartPrices).reduce((runningTotal, price) => runningTotal + price, 0);
console.log("total =", totalPrice);

const messyData = { valid: 100, alsoValid: 50, label: "invoice", missing: null };
const safeTotal = Object.values(messyData)
  .filter((value) => typeof value === "number")
  .reduce((runningTotal, value) => runningTotal + value, 0);
console.log("messy data-r safe total =", safeTotal);
console.log("khali object-e =", Object.values({}).reduce((a, b) => a + b, 0));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Object.values + reduce(fn, 0); number filter korle string-mix theke bacha jay.
