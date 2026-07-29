/* =============================================================
   09-Objects / 02-methods-and-this / Q08
   ============================================================= */

// ---- QUESTION ----
// What happens to `this` inside a normal (non-arrow) function nested in a method?

// ---- EXPLANATION ----
// If you write a normal function inside a method and call it plainly, its
// this isn't the object — in non-strict mode it becomes globalThis.
// This is because the call isn't happening as obj.fn(), it's just happening as fn().
// The easiest fix: use an arrow function instead of a normal function.

// ---- CODE ----
const reportPrinter = {
  reportTitle: "Sales Report",
  printWithNormalFunction() {
    function innerHelper() {
      return "title from inside = " + this.reportTitle;
    }
    return innerHelper();
  },
  printWithArrowFunction() {
    const innerHelper = () => "title from inside = " + this.reportTitle;
    return innerHelper();
  },
};

console.log(reportPrinter.printWithNormalFunction());
console.log(reportPrinter.printWithArrowFunction());

// ---- OUTPUT ----
// title from inside = undefined
// title from inside = Sales Report

// ---- ANSWER ----
// A nested normal function loses this and picks up globalThis; using an arrow function keeps it as the object.
