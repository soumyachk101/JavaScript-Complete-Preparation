/* =============================================================
   06-Functions / 03-arrow-functions / Q10
   ============================================================= */

// ---- QUESTION ----
// Why is using an arrow function as an object method usually a bug?

// ---- BEKKHA (Bangla) ----
// Object method e `this` mane hoy oi object tai -- jemon `cart.showTotal()` e `this === cart`.
// Kintu arrow function nijer `this` banay na, se outer scope er `this` ney.
// Object literal kono notun scope toiri kore na, tai arrow er `this` module/global scope er hoye jay.
// Common bug: `showTotal: () => this.totalPrice` likhle shob shomoy undefined ashe.
// Fix: object method er jonno shorthand method syntax `showTotal() { ... }` use koro.

// ---- CODE ----
const shoppingCart = {
  ownerName: "Soumya",
  totalPrice: 250,
  showWithArrow: () => {
    console.log("arrow method sees totalPrice:", this.totalPrice);
  },
  showWithMethod() {
    console.log("shorthand method sees totalPrice:", this.totalPrice);
  },
  showWithFunction: function () {
    console.log("function keyword sees totalPrice:", this.totalPrice);
  },
};

shoppingCart.showWithArrow();
shoppingCart.showWithMethod();
shoppingCart.showWithFunction();
console.log("owner still fine:", shoppingCart.ownerName);

// ---- OUTPUT ----
// arrow method sees totalPrice: undefined
// shorthand method sees totalPrice: 250
// function keyword sees totalPrice: 250
// owner still fine: Soumya

// ---- UTTOR (short answer) ----
// Object method e arrow use korle `this` oi object hoy na, tai property undefined ashe.
// Method er jonno shorthand `method() { }` syntax use koro.
