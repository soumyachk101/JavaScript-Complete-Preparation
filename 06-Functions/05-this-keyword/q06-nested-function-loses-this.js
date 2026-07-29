/* =============================================================
   06-Functions / 05-this-keyword / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does `this` become undefined inside a normal callback function written inside a method?

// ---- EXPLANATION ----
// Even though it's inside a method, a normal function brings its own `this`.
// forEach's callback isn't called as a method, so its `this` isn't the outer
// object - in non-strict mode that's globalThis.
// So this.cartName shows undefined.
// This is one of the most common `this` bugs in JavaScript.

// ---- CODE ----
const shoppingCart = {
  cartName: "Soumya cart",
  itemList: ["pen", "book"],
  printItems: function () {
    console.log("inside the method, this.cartName =", this.cartName);
    this.itemList.forEach(function (itemName) {
      console.log("inside nested function,", itemName, "-> this.cartName =", this.cartName);
    });
  },
};

shoppingCart.printItems();

// ---- OUTPUT ----
// inside the method, this.cartName = Soumya cart
// inside nested function, pen -> this.cartName = undefined
// inside nested function, book -> this.cartName = undefined

// ---- ANSWER ----
// A normal nested function creates its own `this`, so the outer method's this gets lost.
