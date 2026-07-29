/* =============================================================
   04-Conditionals / 04-ternary-operator / Q07
   ============================================================= */

// ---- QUESTION ----
// Can the two branches of a ternary return different data types, and how can
// you check what type actually came back?

// ---- BEKKHA (Bangla) ----
// Ha, JavaScript-e dui branch-e alada type dite paro, kono error hobe na.
// Kintu eta bipojjonok: result-er type unpredictable hoye jay.
// Practice-e dutoi branch-e ek type rakhai bhalo, na hole pore bug hoy.
// typeof diye check kore dekhte paro ki type asholo.

// ---- CODE ----
const isDiscountActive = true;
const discountValue = isDiscountActive ? 50 : "no discount";
console.log("discountValue =", discountValue, "| typeof =", typeof discountValue);

const isDiscountActiveOff = false;
const discountValueOff = isDiscountActiveOff ? 50 : "no discount";
console.log("discountValueOff =", discountValueOff, "| typeof =", typeof discountValueOff);

// Better: dutoi branch same type
const safeDiscount = isDiscountActiveOff ? 50 : 0;
console.log("safeDiscount =", safeDiscount, "| typeof =", typeof safeDiscount);

// ---- OUTPUT ----
// discountValue = 50 | typeof = number
// discountValueOff = no discount | typeof = string
// safeDiscount = 0 | typeof = number

// ---- UTTOR (short answer) ----
// Ha, alada type dewa jay kintu type unpredictable hoye jay.
// Dutoi branch-e ek type rakhle code safe thake.
