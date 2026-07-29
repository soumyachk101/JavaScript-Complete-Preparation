/* =============================================================
   15-Classes-OOP / 01-class-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a class field written in the class body and a
// property assigned inside the constructor?

// ---- EXPLANATION ----
// A class field like `currencyCode = "INR"` is shorthand for assigning that
// property on every new instance.
// Fields are initialised in source order before the constructor body runs, so the
// constructor can already read and overwrite them.
// Each instance still gets its own copy, including a field holding an array.
// The trap is thinking a field is shared between instances -> it is not; only a
// `static` field would be.

// ---- CODE ----
class ShoppingCart {
  currencyCode = "INR";
  cartItems = [];

  constructor(ownerName, currencyOverride) {
    console.log("field value visible at the start of the constructor:", this.currencyCode);
    this.ownerName = ownerName;
    if (currencyOverride) {
      this.currencyCode = currencyOverride;
    }
  }
}

const rupeeCart = new ShoppingCart("Ananya");
const dollarCart = new ShoppingCart("Rahul", "USD");

rupeeCart.cartItems.push("notebook");

console.log("default currency kept:", rupeeCart.currencyCode);
console.log("constructor overrode the field:", dollarCart.currencyCode);
console.log("first cart items:", rupeeCart.cartItems);
console.log("second cart items stay empty:", dollarCart.cartItems);
console.log("fields are own properties, not shared:", Object.keys(rupeeCart));

// ---- OUTPUT ----
// field value visible at the start of the constructor: INR
// field value visible at the start of the constructor: INR
// default currency kept: INR
// constructor overrode the field: USD
// first cart items: [ 'notebook' ]
// second cart items stay empty: []
// fields are own properties, not shared: [ 'currencyCode', 'cartItems', 'ownerName' ]

// ---- ANSWER ----
// A class field is just a per-instance assignment that runs before the constructor
// body, so the constructor can read or overwrite it.
