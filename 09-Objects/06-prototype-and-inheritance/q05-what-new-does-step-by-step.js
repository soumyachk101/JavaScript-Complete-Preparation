/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q05
   ============================================================= */

// ---- QUESTION ----
// What does the `new` keyword actually do, step by step?

// ---- EXPLANATION ----
// `new Fn(args)` performs four steps: create an empty object, set its prototype to
// Fn.prototype, call Fn with `this` bound to that object, and return that object
// unless the function explicitly returns another object.
// We can reproduce all four steps by hand to prove there is no magic.
// Common trap: returning a primitive from a constructor is ignored, but returning
// an object silently replaces the instance that `new` would have given you.

// ---- CODE ----
function ProductItem(productName, priceValue) {
  this.productName = productName;
  this.priceValue = priceValue;
}
ProductItem.prototype.label = function () {
  return this.productName + " costs " + this.priceValue;
};

function manualNew(ConstructorFn, argumentList) {
  const createdObject = Object.create(ConstructorFn.prototype); // steps 1 and 2
  const returnedValue = ConstructorFn.apply(createdObject, argumentList); // step 3
  return typeof returnedValue === "object" && returnedValue !== null ? returnedValue : createdObject; // step 4
}

const realInstance = new ProductItem("pen", 20);
const handMadeInstance = manualNew(ProductItem, ["pen", 20]);

console.log("real instance label:", realInstance.label());
console.log("hand made instance label:", handMadeInstance.label());
console.log("same prototype:", Object.getPrototypeOf(handMadeInstance) === ProductItem.prototype);
console.log("hand made is instanceof ProductItem:", handMadeInstance instanceof ProductItem);
console.log("own keys match:", JSON.stringify(Object.getOwnPropertyNames(handMadeInstance)) === JSON.stringify(Object.getOwnPropertyNames(realInstance)));

// ---- OUTPUT ----
// real instance label: pen costs 20
// hand made instance label: pen costs 20
// same prototype: true
// hand made is instanceof ProductItem: true
// own keys match: true

// ---- ANSWER ----
// `new` creates an empty object, links it to Fn.prototype, runs Fn with `this` set
// to it, and returns that object unless the function returns a different object.
