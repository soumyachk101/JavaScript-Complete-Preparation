/* =============================================================
   09-Objects / 01-object-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// What happens when you assign to a key that already exists?

// ---- EXPLANATION ----
// If the key already exists, assigning overwrites the old value — no error.
// JS doesn't say "this key already exists", it silently replaces it — this is the trap.
// So overwriting an old key by typo is a very common bug.
// The position doesn't change — the key stays in the same old place.

// ---- CODE ----
const cartItem = {
  productName: "Notebook",
  quantity: 2,
  price: 60,
};

console.log("before =", cartItem);
cartItem.quantity = 5;
cartItem.price = cartItem.price + 10;
console.log("after =", cartItem);
console.log("key order didn't change ->", Object.keys(cartItem));

// ---- OUTPUT ----
// before = { productName: 'Notebook', quantity: 2, price: 60 }
// after = { productName: 'Notebook', quantity: 5, price: 70 }
// key order didn't change -> [ 'productName', 'quantity', 'price' ]

// ---- ANSWER ----
// Assigning to an existing key silently overwrites it, the order doesn't change.
