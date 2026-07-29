/* =============================================================
   09-Objects / 01-object-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// What happens when you assign to a key that already exists?

// ---- BEKKHA (Bangla) ----
// Key already thakle assign korle purono value overwrite hoye jay, error hoy na.
// JS bole na "ei key to ache", chup chap replace kore dey - ei ta trap.
// Tai typo kore purono key overwrite kore fela khub common bug.
// Position change hoy na, key sei purono jaygay-i thake.

// ---- CODE ----
const cartItem = {
  productName: "Notebook",
  quantity: 2,
  price: 60,
};

console.log("age =", cartItem);
cartItem.quantity = 5;
cartItem.price = cartItem.price + 10;
console.log("pore =", cartItem);
console.log("key order paltaye ni ->", Object.keys(cartItem));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Existing key-te assign korle chup chap overwrite hoy, order change hoy na.
