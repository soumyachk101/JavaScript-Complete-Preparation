/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q05
   ============================================================= */

// ---- QUESTION ----
// Is an empty array `[]` truthy or falsy in JavaScript, and why does
// `if (cartItems)` fail to detect an empty cart?

// ---- EXPLANATION ----
// `[]` is an object, and in JS EVERY object is truthy.
// Whether it has items inside or not doesn't change the array's truthiness.
// So `if (cartItems)` gives true even for an empty cart -> a classic bug.
// To know if it's empty, you need to check `cartItems.length`.
// Remember: arrays are not in the falsy list, so an array is never falsy.

// ---- CODE ----
const emptyCart = [];
const filledCart = ["book", "pen"];

console.log("emptyCart =", emptyCart, "-> Boolean =", Boolean(emptyCart));
console.log("filledCart =", filledCart, "-> Boolean =", Boolean(filledCart));

if (emptyCart) {
  console.log("Wrong way -> if (emptyCart) is true, looks like the cart has items");
}

console.log("emptyCart.length =", emptyCart.length, "-> Boolean =", Boolean(emptyCart.length));
if (emptyCart.length) {
  console.log("This line won't print");
} else {
  console.log("Correct way -> emptyCart.length is 0, the cart is empty");
}

if (filledCart.length) {
  console.log("Correct way -> filledCart has", filledCart.length, "items");
}

// ---- OUTPUT ----
// emptyCart = [] -> Boolean = true
// filledCart = [ 'book', 'pen' ] -> Boolean = true
// Wrong way -> if (emptyCart) is true, looks like the cart has items
// emptyCart.length = 0 -> Boolean = false
// Correct way -> emptyCart.length is 0, the cart is empty
// Correct way -> filledCart has 2 items

// ---- ANSWER ----
// [] is truthy, because an array is an object too and every object is truthy.
// To know if it's empty, check array.length, not the array itself.
