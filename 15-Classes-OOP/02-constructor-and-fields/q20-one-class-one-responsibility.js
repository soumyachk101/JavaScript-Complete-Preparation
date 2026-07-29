/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q20
   ============================================================= */

// ---- QUESTION ----
// Why should one class handle only one responsibility?

// ---- EXPLANATION ----
// A class that stores order data, formats currency and also pretends to send email
// has three reasons to change, so every change risks breaking the other two jobs.
// Splitting it gives small pieces that are easy to read, reuse and test on their
// own.
// The trap is the opposite extreme -> one class per line of code is just as hard to
// follow, so split by responsibility, not by size.

// ---- CODE ----
class OrderDoingEverything {
  constructor(itemName, priceInRupees) {
    this.itemName = itemName;
    this.priceInRupees = priceInRupees;
  }
  formatPrice() {
    return `Rs ${this.priceInRupees.toFixed(2)}`;
  }
  sendReceiptEmail(toAddress) {
    return `pretending to email ${toAddress}: ${this.itemName} ${this.formatPrice()}`;
  }
}

class Order {
  constructor(itemName, priceInRupees) {
    this.itemName = itemName;
    this.priceInRupees = priceInRupees;
  }
}

class PriceFormatter {
  format(priceInRupees) {
    return `Rs ${priceInRupees.toFixed(2)}`;
  }
}

class ReceiptMailer {
  constructor(priceFormatter) {
    this.priceFormatter = priceFormatter;
  }
  send(order, toAddress) {
    return `pretending to email ${toAddress}: ${order.itemName} ${this.priceFormatter.format(order.priceInRupees)}`;
  }
}

const everythingOrder = new OrderDoingEverything("Keyboard", 1499);
console.log("one big class:", everythingOrder.sendReceiptEmail("soumya@example.com"));

const splitOrder = new Order("Keyboard", 1499);
const mailer = new ReceiptMailer(new PriceFormatter());
console.log("split classes:", mailer.send(splitOrder, "soumya@example.com"));
console.log("formatter is reusable on its own:", new PriceFormatter().format(99));

// ---- OUTPUT ----
// one big class: pretending to email soumya@example.com: Keyboard Rs 1499.00
// split classes: pretending to email soumya@example.com: Keyboard Rs 1499.00
// formatter is reusable on its own: Rs 99.00

// ---- ANSWER ----
// Give each class a single reason to change, so the pieces stay small, reusable
// and safe to edit independently.
