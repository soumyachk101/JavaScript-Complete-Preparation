/* =============================================================
   06-Functions / 05-this-keyword / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does `this` become undefined inside a normal callback function written inside a method?

// ---- BEKKHA (Bangla) ----
// Method-er bhitore thakleo, normal function nijer `this` niye ashe. forEach-er
// callback ta method hishebe call hoy na, tai tar `this` outer object noy -
// non-strict mode-e seta globalThis. Tai this.cartName undefined dekhay.
// Eta JavaScript-er sob theke common `this` bug.

// ---- CODE ----
const shoppingCart = {
  cartName: "Soumya cart",
  itemList: ["pen", "book"],
  printItems: function () {
    console.log("method-er bhitore this.cartName =", this.cartName);
    this.itemList.forEach(function (itemName) {
      console.log("nested function-e", itemName, "-> this.cartName =", this.cartName);
    });
  },
};

shoppingCart.printItems();

// ---- OUTPUT ----
// method-er bhitore this.cartName = Soumya cart
// nested function-e pen -> this.cartName = undefined
// nested function-e book -> this.cartName = undefined

// ---- UTTOR (short answer) ----
// Normal nested function nijer `this` toiri kore, outer method-er this hariye jay.
