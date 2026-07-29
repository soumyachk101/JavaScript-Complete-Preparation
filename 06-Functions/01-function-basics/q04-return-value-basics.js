/* =============================================================
   06-Functions / 01-function-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// What does the return statement actually give back to the caller?

// ---- EXPLANATION ----
// return ends the function's work and gives a value back to the caller.
// That value can be stored in a variable, or passed to another function.
// Many beginners think console.log is the same as return - but log only displays
// on screen, it does not return a value. So a function that only logs returns undefined.

// ---- CODE ----
function calculateDiscount(originalPrice, discountPercent) {
  return originalPrice - (originalPrice * discountPercent) / 100;
}

function printDiscount(originalPrice, discountPercent) {
  console.log("just printing:", originalPrice - (originalPrice * discountPercent) / 100);
}

const finalPrice = calculateDiscount(1000, 20);
console.log("value received from return ->", finalPrice);

const printedResult = printDiscount(1000, 20);
console.log("result of the printing function ->", printedResult);

// ---- OUTPUT ----
// value received from return -> 800
// just printing: 800
// result of the printing function -> undefined

// ---- ANSWER ----
// return gives back a value, console.log only displays it. The two are not the same thing.
