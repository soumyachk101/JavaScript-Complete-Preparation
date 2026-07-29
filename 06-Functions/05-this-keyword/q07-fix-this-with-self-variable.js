/* =============================================================
   06-Functions / 05-this-keyword / Q07
   ============================================================= */

// ---- QUESTION ----
// How did older JavaScript code fix the lost-`this` problem before arrow functions existed?

// ---- EXPLANATION ----
// An old trick was writing `const self = this;` at the start of a method.
// `self` is just a normal variable, so it's accessible through closure in a
// nested function and doesn't change even if the call site changes.
// You'll see names like `self`, `that`, or `_this` in many older codebases -
// this is exactly what they're doing.

// ---- CODE ----
const shoppingCart = {
  cartName: "Soumya cart",
  itemList: ["pen", "book"],
  printItems: function () {
    const self = this;
    this.itemList.forEach(function (itemName) {
      console.log(self.cartName, "->", itemName);
    });
  },
};

shoppingCart.printItems();

// ---- OUTPUT ----
// Soumya cart -> pen
// Soumya cart -> book

// ---- ANSWER ----
// `const self = this` turns this into a normal variable, then closure makes it work.
