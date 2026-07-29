/* =============================================================
   06-Functions / 05-this-keyword / Q08
   ============================================================= */

// ---- QUESTION ----
// How does using an arrow function as the callback fix the lost-`this` problem?

// ---- EXPLANATION ----
// An arrow function has no own `this`. It borrows `this` from the lexical
// scope, meaning from where it was written. An arrow written inside a method
// gets that method's this. So the `self` variable is no longer needed - this is the modern fix.

// ---- CODE ----
const shoppingCart = {
  cartName: "Soumya cart",
  itemList: ["pen", "book"],
  printItems: function () {
    this.itemList.forEach((itemName) => {
      console.log(this.cartName, "->", itemName);
    });
  },
};

shoppingCart.printItems();

// ---- OUTPUT ----
// Soumya cart -> pen
// Soumya cart -> book

// ---- ANSWER ----
// An arrow function takes `this` from the outer scope, so the method's this stays correct.
