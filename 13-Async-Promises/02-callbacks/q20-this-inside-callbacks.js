/* =============================================================
   13-Async-Promises / 02-callbacks / Q20
   ============================================================= */

// ---- QUESTION ----
// Why does `this` become wrong inside a callback, and what are the ways to fix it?

// ---- EXPLANATION ----
// `this` in a normal function is decided by HOW the function is called, not
// where it was written. When you pass a method as a callback, the object is
// left behind and `this` is no longer that object.
// Arrow functions have no own `this`; they use the enclosing scope's, which is
// why they are the usual fix. bind, a saved `self` reference, and forEach's
// thisArg parameter also work.
// The trap: `object.method` alone loses the object - only `object.method()`
// keeps it.

// ---- CODE ----
function delay(milliseconds, delayCallback) {
  setTimeout(delayCallback, milliseconds);
}

const inventoryCounter = {
  labelText: "warehouse",
  itemNames: ["bolt", "nut"],

  brokenReport: function () {
    delay(5, function plainCallback() {
      console.log("broken  | this.labelText ->", String(this && this.labelText));
    });
  },

  arrowReport: function () {
    delay(15, () => {
      console.log("arrow   | this.labelText ->", this.labelText);
    });
  },

  bindReport: function () {
    delay(25, function boundCallback() {
      console.log("bind    | this.labelText ->", this.labelText);
    }.bind(this));
  },

  selfReport: function () {
    const selfReference = this;
    delay(35, function closureCallback() {
      console.log("self    | this.labelText ->", selfReference.labelText);
    });
  },

  thisArgReport: function () {
    this.itemNames.forEach(function printItem(itemName) {
      console.log("thisArg |", this.labelText, "holds", itemName);
    }, this);
  }
};

inventoryCounter.thisArgReport();
inventoryCounter.brokenReport();
inventoryCounter.arrowReport();
inventoryCounter.bindReport();
inventoryCounter.selfReport();

const detachedMethod = inventoryCounter.arrowReport;
console.log("detached method still a function ->", typeof detachedMethod === "function");

// ---- OUTPUT ----
// thisArg | warehouse holds bolt
// thisArg | warehouse holds nut
// detached method still a function -> true
// broken  | this.labelText -> undefined
// arrow   | this.labelText -> warehouse
// bind    | this.labelText -> warehouse
// self    | this.labelText -> warehouse

// ---- ANSWER ----
// `this` follows the call site, so a detached callback loses its object; fix it
// with an arrow function, bind, a saved self reference, or a thisArg parameter.
