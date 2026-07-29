/* =============================================================
   04-Conditionals / 04-ternary-operator / Q14
   ============================================================= */

// ---- QUESTION ----
// How can a ternary be used to decide a property value while an object literal
// is being created?

// ---- BEKKHA (Bangla) ----
// Object literal-e property-r value-r jaygay expression bosano jay.
// if statement okhane bosbe na, kintu ternary bose karon eta expression.
// Ei bhabe object banabar somoyei decision niye newa jay.
// Trap: value-r jaygay if likhle SyntaxError, tai ternary-i rasta.

// ---- CODE ----
const orderTotal = 2500;
const isPrimeMember = false;

const orderSummary = {
  orderTotal: orderTotal,
  shippingCharge: orderTotal >= 2000 ? 0 : 60,
  deliverySpeed: isPrimeMember ? "next day" : "standard",
  badge: orderTotal >= 2000 ? "free shipping" : "add more items",
};

console.log("orderSummary.orderTotal     =", orderSummary.orderTotal);
console.log("orderSummary.shippingCharge =", orderSummary.shippingCharge);
console.log("orderSummary.deliverySpeed  =", orderSummary.deliverySpeed);
console.log("orderSummary.badge          =", orderSummary.badge);

// ---- OUTPUT ----
// orderSummary.orderTotal     = 2500
// orderSummary.shippingCharge = 0
// orderSummary.deliverySpeed  = standard
// orderSummary.badge          = free shipping

// ---- UTTOR (short answer) ----
// Object literal-e value-r jaygay ternary bose, karon eta expression.
// if okhane bosbe na.
