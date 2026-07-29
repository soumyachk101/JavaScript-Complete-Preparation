/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q09
   ============================================================= */

// ---- QUESTION ----
// If const cannot be reassigned, why can you still change the contents of a
// const object or array?

// ---- EXPLANATION ----
// const protects the binding, meaning the link between the name and the value,
// not the value itself.
// For a number or a string that looks like immutability only because those
// values cannot be changed in place anyway.
// For an object or an array the value is a reference, and the reference stays
// the same while the properties or elements behind it change freely.
// So adding, editing and deleting properties is allowed, while pointing the
// name at a brand new object is not.
// The trap is announcing "it is const, it cannot change" about data that every
// other function in the file can rewrite.

// ---- CODE ----
const cart = { item: "notebook", quantity: 1 };
cart.quantity = 3;
cart.giftWrap = true;
delete cart.item;
console.log("const object after mutation:", cart);

const scores = [10, 20];
scores.push(30);
scores[0] = 99;
console.log("const array after mutation:", scores);

try {
  cart = { item: "pen" };
} catch (error) {
  console.log("pointing the name elsewhere ->", error.constructor.name + ":", error.message);
}

try {
  scores = [];
} catch (error) {
  console.log("replacing the array ->", error.constructor.name + ":", error.message);
}

console.log("bindings still point at the original values:", cart, scores);

// ---- OUTPUT ----
// const object after mutation: { quantity: 3, giftWrap: true }
// const array after mutation: [ 99, 20, 30 ]
// pointing the name elsewhere -> TypeError: Assignment to constant variable.
// replacing the array -> TypeError: Assignment to constant variable.
// bindings still point at the original values: { quantity: 3, giftWrap: true } [ 99, 20, 30 ]

// ---- ANSWER ----
// const freezes the binding, not the data, so a const object or array can be
// mutated all day - only reassigning the name itself throws.
