/* =============================================================
   06-Functions / 03-arrow-functions / Q15
   ============================================================= */

// ---- QUESTION ----
// Does an arrow function have a `prototype` property, and why does that matter?

// ---- EXPLANATION ----
// A normal function has a `prototype` object -- instances created with `new` get methods from it.
// An arrow function has NO `prototype` property, its value is undefined.
// This is exactly why an arrow function can't work as a constructor (the real reason for Q14).
// Common bug: writing `ArrowFn.prototype.someMethod = ...` --
// then a "Cannot set properties of undefined" TypeError appears.

// ---- CODE ----
function NormalBuilder(itemName) {
  this.itemName = itemName;
}
const arrowBuilder = (itemName) => itemName;

console.log("normal fn prototype type:", typeof NormalBuilder.prototype);
console.log("arrow fn prototype type:", typeof arrowBuilder.prototype);
console.log("arrow fn prototype value:", arrowBuilder.prototype);

NormalBuilder.prototype.showName = function () {
  return "item is " + this.itemName;
};
console.log("normal prototype method:", new NormalBuilder("pen").showName());

try {
  arrowBuilder.prototype.showName = function () {};
} catch (err) {
  console.log("arrow prototype error:", err.message);
}

// ---- OUTPUT ----
// normal fn prototype type: object
// arrow fn prototype type: undefined
// arrow fn prototype value: undefined
// normal prototype method: item is pen
// arrow prototype error: Cannot set properties of undefined (setting 'showName')

// ---- ANSWER ----
// An arrow function has no `prototype` property, so it comes back as undefined.
// This is why you can't add prototype methods to it or use `new` on it.
