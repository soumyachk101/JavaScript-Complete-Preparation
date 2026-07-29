/* =============================================================
   04-Conditionals / 04-ternary-operator / Q11
   ============================================================= */

// ---- QUESTION ----
// When should you use a ternary instead of the && operator for producing a
// conditional value?

// ---- BEKKHA (Bangla) ----
// && condition false hole condition-er value-i firiye dey, "" ba false type.
// Ternary always tomar dewa dui value-r ekta dey, controlled result.
// Tai display string banate ternary safe, && surprise dite pare.
// Trap: 0 && "text" -> 0 pao, screen-e "0" print hoye jay.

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

// ---- UTTOR (short answer) ----
// && falsy hole sei falsy value-i dey, ternary always tomar dui value-r ekta dey.
// Display-er jonno ternary beshi safe.
