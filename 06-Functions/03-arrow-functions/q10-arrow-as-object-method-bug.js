/* =============================================================
   06-Functions / 03-arrow-functions / Q10
   ============================================================= */

// ---- QUESTION ----
// Why is using an arrow function as an object method usually a bug?

// ---- EXPLANATION ----
// In an object method, `this` refers to that object -- like `cart.showTotal()` where `this === cart`.
// But an arrow function doesn't create its own `this`, it takes the outer scope's `this`.
// An object literal doesn't create a new scope, so an arrow's `this` ends up being the module/global scope's.
// Common bug: writing `showTotal: () => this.totalPrice` always gives undefined.
// Fix: use the shorthand method syntax `showTotal() { ... }` for object methods.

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

// ---- ANSWER ----
// Using an arrow as an object method means `this` isn't that object, so properties come back undefined.
// Use the shorthand `method() { }` syntax for methods.
