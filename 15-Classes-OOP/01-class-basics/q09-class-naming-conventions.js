/* =============================================================
   15-Classes-OOP / 01-class-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// What naming convention do classes follow, and does JavaScript enforce it?

// ---- EXPLANATION ----
// Classes are named in PascalCase (InvoiceItem), while instances and normal
// functions use camelCase (invoiceItem).
// A class name is normally a singular noun, because it describes one thing.
// JavaScript does not enforce any of this -> a lowercase class name runs fine.
// The trap is that a lowercase class reads like a function, so other developers
// call it without `new` and get a TypeError.

// ---- CODE ----
class InvoiceItem {
  constructor(itemName, priceInRupees) {
    this.itemName = itemName;
    this.priceInRupees = priceInRupees;
  }
}

class shipment {
  constructor(trackingCode) {
    this.trackingCode = trackingCode;
  }
}

const firstInvoiceItem = new InvoiceItem("Keyboard", 1200);
const outgoingShipment = new shipment("TRK-9911");

console.log("PascalCase class name:", InvoiceItem.name);
console.log("instance built from it:", firstInvoiceItem.itemName, firstInvoiceItem.priceInRupees);
console.log("a lowercase class still works:", outgoingShipment.trackingCode);
console.log("but its name reads like a function:", shipment.name);
console.log("the instance remembers its class name:", firstInvoiceItem.constructor.name);

// ---- OUTPUT ----
// PascalCase class name: InvoiceItem
// instance built from it: Keyboard 1200
// a lowercase class still works: TRK-9911
// but its name reads like a function: shipment
// the instance remembers its class name: InvoiceItem

// ---- ANSWER ----
// Use PascalCase singular nouns for classes and camelCase for instances; the rule
// is a readability convention, not something the engine checks.
