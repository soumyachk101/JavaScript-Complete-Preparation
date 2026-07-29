/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q18
   ============================================================= */

// ---- QUESTION ----
// Why is putting an array or object on the prototype a classic bug?

// ---- EXPLANATION ----
// A prototype property is shared by every instance, which is perfect for methods but
// dangerous for mutable data such as arrays and objects.
// Calling push on an inherited array mutates the ONE shared array, so every instance
// sees the change; assigning a new value instead creates an own property and only
// then does the instance get its own copy.
// Common trap: reading looks per-instance while mutating is global — the fix is to
// initialise mutable data inside the constructor.

// ---- CODE ----
function ShoppingCartBroken() {}
ShoppingCartBroken.prototype.itemList = [];

const firstCart = new ShoppingCartBroken();
const secondCart = new ShoppingCartBroken();
firstCart.itemList.push("apple");

console.log("first cart items:", firstCart.itemList);
console.log("second cart items (leaked):", secondCart.itemList);
console.log("both share one array:", firstCart.itemList === secondCart.itemList);
console.log("first cart owns itemList:", firstCart.hasOwnProperty("itemList"));

function ShoppingCartFixed() {
  this.itemList = [];
}
const thirdCart = new ShoppingCartFixed();
const fourthCart = new ShoppingCartFixed();
thirdCart.itemList.push("apple");

console.log("third cart items:", thirdCart.itemList);
console.log("fourth cart items:", fourthCart.itemList);
console.log("both carts share one array:", thirdCart.itemList === fourthCart.itemList);

// ---- OUTPUT ----
// first cart items: [ 'apple' ]
// second cart items (leaked): [ 'apple' ]
// both share one array: true
// first cart owns itemList: false
// third cart items: [ 'apple' ]
// fourth cart items: []
// both carts share one array: false

// ---- ANSWER ----
// Because the mutable value lives on the shared prototype, so one instance mutating
// it changes it for all; create such data inside the constructor instead.
