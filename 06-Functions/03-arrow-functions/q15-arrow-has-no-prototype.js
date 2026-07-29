/* =============================================================
   06-Functions / 03-arrow-functions / Q15
   ============================================================= */

// ---- QUESTION ----
// Does an arrow function have a `prototype` property, and why does that matter?

// ---- BEKKHA (Bangla) ----
// Normal function er ekta `prototype` object thake -- `new` diye banano instance oitar theke method paye.
// Arrow function er `prototype` property NEI, value undefined.
// Ei karonei arrow function constructor hishebe kaj korte pare na (Q14 er asol reason).
// Common bug: `ArrowFn.prototype.someMethod = ...` likha -- tokhon
// "Cannot set properties of undefined" TypeError ashe.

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

// ---- UTTOR (short answer) ----
// Arrow function er `prototype` property nei, tai undefined ashe.
// Ei jonno arrow diye prototype method add kora ba `new` kora jay na.
