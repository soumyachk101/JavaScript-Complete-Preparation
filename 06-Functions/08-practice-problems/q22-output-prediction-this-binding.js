/* =============================================================
   06-Functions / 08-practice-problems / Q22
   ============================================================= */

// ---- QUESTION ----
// Predict the output: what is `this` in each of these calls?

// ---- EXPLANATION ----
// For a normal function, `this` is decided by the call site, not by where the function was written.
// Called as objectName.method(), `this` is that object; called bare, `this` is undefined in a module or strict code.
// An arrow function has no `this` of its own, so it borrows the `this` of the scope it was defined in.
// WHY: nearly every "cannot read properties of undefined" bug in callbacks comes from a lost `this`.
// Common trap: writing an object method as an arrow - it captures the outer scope, never the object.

// ---- CODE ----
"use strict";

const shopCounter = {
  shopName: "Book Bazar",
  normalMethod: function () {
    return this === undefined ? "this is undefined" : this.shopName;
  },
  arrowMethod: () => {
    return typeof this === "undefined" || this.shopName === undefined
      ? "arrow has no shopName"
      : this.shopName;
  },
  delayedNormal: function () {
    const nestedNormal = function () {
      return this === undefined ? "nested normal lost this" : this.shopName;
    };
    return nestedNormal();
  },
  delayedArrow: function () {
    const nestedArrow = () => this.shopName;
    return nestedArrow();
  }
};

console.log("normalMethod ->", shopCounter.normalMethod());
console.log("arrowMethod ->", shopCounter.arrowMethod());
console.log("nested normal function ->", shopCounter.delayedNormal());
console.log("nested arrow function ->", shopCounter.delayedArrow());

const detachedMethod = shopCounter.normalMethod;
console.log("detached method ->", detachedMethod());
console.log("re-bound with call ->", detachedMethod.call(shopCounter));
console.log("re-bound with bind ->", detachedMethod.bind({ shopName: "Other Shop" })());

// ---- OUTPUT ----
// normalMethod -> Book Bazar
// arrowMethod -> arrow has no shopName
// nested normal function -> nested normal lost this
// nested arrow function -> Book Bazar
// detached method -> this is undefined
// re-bound with call -> Book Bazar
// re-bound with bind -> Other Shop

// ---- ANSWER ----
// A normal function takes `this` from the call site, so detaching it loses the object.
// An arrow takes `this` from where it was written, which fixes nested callbacks but breaks object methods.
