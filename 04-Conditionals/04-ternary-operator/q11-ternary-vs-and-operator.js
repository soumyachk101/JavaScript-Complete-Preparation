/* =============================================================
   04-Conditionals / 04-ternary-operator / Q11
   ============================================================= */

// ---- QUESTION ----
// When should you use a ternary instead of the && operator for producing a
// conditional value?

// ---- EXPLANATION ----
// If a condition is false, `&&` returns the condition's own value, which
// might be "" or false type.
// A ternary always gives one of the two values you provided, a controlled result.
// So a ternary is safer for building a display string, `&&` can surprise you.
// Trap: `0 && "text"` -> you get 0, and the screen prints "0".

// ---- CODE ----
const cartItemCount = 0;
console.log("cartItemCount =", cartItemCount);

const withAnd = cartItemCount && "items in cart";
console.log("with &&      ->", withAnd, "| typeof =", typeof withAnd);

const withTernary = cartItemCount ? "items in cart" : "cart is empty";
console.log("with ternary ->", withTernary, "| typeof =", typeof withTernary);

const filledCart = 4;
console.log("filled && ->", filledCart && "items in cart");
console.log("filled ?: ->", filledCart ? "items in cart" : "cart is empty");

// ---- OUTPUT ----
// cartItemCount = 0
// with &&      -> 0 | typeof = number
// with ternary -> cart is empty | typeof = string
// filled && -> items in cart
// filled ?: -> items in cart

// ---- ANSWER ----
// && gives back the falsy value itself when falsy, a ternary always gives one of your two values.
// A ternary is safer for display purposes.
