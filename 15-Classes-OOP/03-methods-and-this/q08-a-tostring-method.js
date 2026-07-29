/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q08
   ============================================================= */

// ---- QUESTION ----
// What does a toString method change about how an instance is used?

// ---- EXPLANATION ----
// Whenever an object is used where a string is expected, JavaScript calls its
// toString, so a custom one replaces the useless "[object Object]".
// Template strings and string concatenation both go through it.
// The trap is expecting console.log of the object to use it -> Node prints its own
// inspect view of the fields instead.

// ---- CODE ----
class MoneyAmount {
  constructor(amountInRupees) {
    this.amountInRupees = amountInRupees;
  }

  toString() {
    return `Rs ${this.amountInRupees.toFixed(2)}`;
  }
}

const ticketPrice = new MoneyAmount(249.5);
console.log("inside a template string:", `${ticketPrice}`);
console.log("with concatenation:", "price is " + ticketPrice);
console.log("explicit String() call:", String(ticketPrice));
console.log("console.log of the object ignores toString:", ticketPrice);

class WithoutToString {
  constructor(amountInRupees) {
    this.amountInRupees = amountInRupees;
  }
}
console.log("default toString:", `${new WithoutToString(10)}`);

// ---- OUTPUT ----
// inside a template string: Rs 249.50
// with concatenation: price is Rs 249.50
// explicit String() call: Rs 249.50
// console.log of the object ignores toString: MoneyAmount { amountInRupees: 249.5 }
// default toString: [object Object]

// ---- ANSWER ----
// toString controls the string form of an instance for templates and
// concatenation, but console.log still prints Node's own field view.
