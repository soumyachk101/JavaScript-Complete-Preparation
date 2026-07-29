/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q04
   ============================================================= */

// ---- QUESTION ----
// What happens to a field when the matching constructor argument is not passed?

// ---- EXPLANATION ----
// JavaScript does not complain about missing arguments, the parameter is simply
// undefined and that undefined gets stored on the instance.
// The bug then shows up much later, usually as "undefined" inside a message or as
// NaN inside a calculation.
// The trap is trusting the caller -> either give the parameter a default or
// validate it.

// ---- CODE ----
class InvoiceLine {
  constructor(itemName, unitPrice, quantity) {
    this.itemName = itemName;
    this.unitPrice = unitPrice;
    this.quantity = quantity;
    this.lineTotal = unitPrice * quantity;
  }
}

const incompleteLine = new InvoiceLine("Notebook", 120);
console.log("item name:", incompleteLine.itemName);
console.log("quantity:", incompleteLine.quantity);
console.log("line total:", incompleteLine.lineTotal);
console.log("is the total a real number?", Number.isFinite(incompleteLine.lineTotal));
console.log("message with the hole in it:", `${incompleteLine.quantity} x ${incompleteLine.itemName}`);

// ---- OUTPUT ----
// item name: Notebook
// quantity: undefined
// line total: NaN
// is the total a real number? false
// message with the hole in it: undefined x Notebook

// ---- ANSWER ----
// A missing argument silently becomes undefined and poisons anything computed
// from it, so defaults or validation are needed.
