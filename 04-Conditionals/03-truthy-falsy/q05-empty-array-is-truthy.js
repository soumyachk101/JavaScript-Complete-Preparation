/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q05
   ============================================================= */

// ---- QUESTION ----
// Is an empty array `[]` truthy or falsy in JavaScript, and why does
// `if (cartItems)` fail to detect an empty cart?

// ---- BEKKHA (Bangla) ----
// [] holo ek-ta object, ar JS-e SOB object truthy.
// Bhitore item ache ki nei, tate array-r truthiness bodlay na.
// Tai if (cartItems) khali cart-eo true dey -> classic bug.
// Khali ki na jante hole cartItems.length dekhte hobe.
// Mone rakho: falsy list-e array nei, tai array kokhono falsy noy.

// ---- CODE ----
const emptyCart = [];
const filledCart = ["book", "pen"];

console.log("emptyCart =", emptyCart, "-> Boolean =", Boolean(emptyCart));
console.log("filledCart =", filledCart, "-> Boolean =", Boolean(filledCart));

if (emptyCart) {
  console.log("Bhul way -> if (emptyCart) true, mone hocche cart-e jinis ache");
}

console.log("emptyCart.length =", emptyCart.length, "-> Boolean =", Boolean(emptyCart.length));
if (emptyCart.length) {
  console.log("Ei line ashbe na");
} else {
  console.log("Thik way -> emptyCart.length 0, cart khali");
}

if (filledCart.length) {
  console.log("Thik way -> filledCart-e ache", filledCart.length, "ta item");
}

// ---- OUTPUT ----
// emptyCart = [] -> Boolean = true
// filledCart = [ 'book', 'pen' ] -> Boolean = true
// Bhul way -> if (emptyCart) true, mone hocche cart-e jinis ache
// emptyCart.length = 0 -> Boolean = false
// Thik way -> emptyCart.length 0, cart khali
// Thik way -> filledCart-e ache 2 ta item

// ---- UTTOR (short answer) ----
// [] truthy, karon array-o ek-ta object ar object mattroi truthy.
// Khali ki na bujhte array.length check koro, array-take noy.
