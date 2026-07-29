/* =============================================================
   06-Functions / 05-this-keyword / Q07
   ============================================================= */

// ---- QUESTION ----
// How did older JavaScript code fix the lost-`this` problem before arrow functions existed?

// ---- BEKKHA (Bangla) ----
// Purono trick: method-er suru-te `const self = this;` likhe rakha hoto. `self`
// ekta normal variable, tai closure-er maddhome nested function-e paowa jay ebong
// call-site bodlaleo bodlay na. Onek purono codebase-e `self`, `that` ba `_this`
// naam dekhbe - ei kaaj-i kore.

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

// ---- UTTOR (short answer) ----
// `const self = this` diye this-ke normal variable banano hoy, tarpor closure kaaj kore.
