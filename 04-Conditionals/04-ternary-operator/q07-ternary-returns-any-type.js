/* =============================================================
   04-Conditionals / 04-ternary-operator / Q07
   ============================================================= */

// ---- QUESTION ----
// Can the two branches of a ternary return different data types, and how can
// you check what type actually came back?

// ---- EXPLANATION ----
// Yes, in JavaScript the two branches can return different types, no error occurs.
// But this is risky: the result's type becomes unpredictable.
// In practice it's better to keep both branches the same type, otherwise bugs
// show up later.
// You can check what type actually came back using typeof.

// ---- CODE ----
const isDiscountActive = true;
const discountValue = isDiscountActive ? 50 : "no discount";
console.log("discountValue =", discountValue, "| typeof =", typeof discountValue);

const isDiscountActiveOff = false;
const discountValueOff = isDiscountActiveOff ? 50 : "no discount";
console.log("discountValueOff =", discountValueOff, "| typeof =", typeof discountValueOff);

// Better: both branches same type
const safeDiscount = isDiscountActiveOff ? 50 : 0;
console.log("safeDiscount =", safeDiscount, "| typeof =", typeof safeDiscount);

// ---- OUTPUT ----
// discountValue = 50 | typeof = number
// discountValueOff = no discount | typeof = string
// safeDiscount = 0 | typeof = number

// ---- ANSWER ----
// Yes, different types can be returned, but that makes the type unpredictable.
// Keeping both branches the same type keeps the code safe.
