/* =============================================================
   06-Functions / 05-this-keyword / Q08
   ============================================================= */

// ---- QUESTION ----
// How does using an arrow function as the callback fix the lost-`this` problem?

// ---- BEKKHA (Bangla) ----
// Arrow function-er nijer `this` nei. Se lexical scope theke, mane je jaygay
// lekha hoyeche sekhan theke, `this` dhar kore ney. Method-er bhitore lekha
// arrow-er this ta-i method-er this. Tai `self` variable ar lagey na - eta-i
// modern fix.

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

// ---- UTTOR (short answer) ----
// Arrow function outer scope theke `this` ney, tai method-er this thik thake.
