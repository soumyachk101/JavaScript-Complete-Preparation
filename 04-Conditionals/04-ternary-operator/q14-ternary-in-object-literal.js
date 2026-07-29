/* =============================================================
   04-Conditionals / 04-ternary-operator / Q14
   ============================================================= */

// ---- QUESTION ----
// How can a ternary be used to decide a property value while an object literal
// is being created?

// ---- EXPLANATION ----
// Inside an object literal, an expression can go where a property's value is.
// An if statement can't go there, but a ternary fits because it's an expression.
// This way, the decision is made right while the object is being built.
// Trap: putting an if where a value goes causes a SyntaxError, so a ternary is the way.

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

// ---- ANSWER ----
// A ternary fits where a value goes in an object literal, because it's an expression.
// An if statement can't go there.
