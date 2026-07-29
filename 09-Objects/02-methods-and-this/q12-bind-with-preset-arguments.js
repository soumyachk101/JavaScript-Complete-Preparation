/* =============================================================
   09-Objects / 02-methods-and-this / Q12
   ============================================================= */

// ---- QUESTION ----
// How does bind() let you pre-fill arguments (partial application)?

// ---- BEKKHA (Bangla) ----
// bind(thisValue, arg1, arg2) dile sei argument gulo agei set hoye jay.
// Pore call korar somoy jei argument dao segulo baki position-e boshe.
// Ei ke partial application bole - ekta general function theke specialised
// function banano. this dorkar na hole prothome null pathiye dile-o cholbe.

// ---- CODE ----
function applyDiscount(discountPercent, originalPrice) {
  return originalPrice - (originalPrice * discountPercent) / 100;
}

const tenPercentOff = applyDiscount.bind(null, 10);
const halfPriceOff = applyDiscount.bind(null, 50);

console.log("full function =", applyDiscount(10, 1000));
console.log("10% preset =", tenPercentOff(1000));
console.log("50% preset =", halfPriceOff(1000));
console.log("preset kora arg count =", tenPercentOff.length);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// bind-e extra argument dile segulo age theke bhora thake - partial application.
