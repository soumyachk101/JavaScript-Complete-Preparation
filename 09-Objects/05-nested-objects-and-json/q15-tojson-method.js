/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q15
   ============================================================= */

// ---- QUESTION ----
// What is toJSON() and when is it used?

// ---- EXPLANATION ----
// If an object has a toJSON method, JSON.stringify calls it and serializes the
// RETURNED value instead of the object itself.
// It lets a class decide its own wire format in one place, so callers do not
// have to build a plain copy by hand.
// Real-world use: Date has a built-in toJSON, which is why dates become strings.
// The common trap: toJSON only affects stringify. JSON.parse knows nothing
// about it, so the value comes back as whatever shape toJSON produced.

// ---- CODE ----
class MoneyAmount {
  constructor(rupees, paise) {
    this.rupees = rupees;
    this.paise = paise;
  }
  toJSON() {
    return this.rupees + "." + String(this.paise).padStart(2, "0");
  }
}

const invoiceRecord = { invoiceId: "INV-7", total: new MoneyAmount(1250, 5) };
console.log("with toJSON =", JSON.stringify(invoiceRecord));

const plainCopy = { rupees: 1250, paise: 5 };
console.log("without toJSON =", JSON.stringify({ invoiceId: "INV-7", total: plainCopy }));

const parsedBack = JSON.parse(JSON.stringify(invoiceRecord));
console.log("parsed total value =", parsedBack.total);
console.log("still a MoneyAmount? ->", parsedBack.total instanceof MoneyAmount);

// ---- OUTPUT ----
// with toJSON = {"invoiceId":"INV-7","total":"1250.05"}
// without toJSON = {"invoiceId":"INV-7","total":{"rupees":1250,"paise":5}}
// parsed total value = 1250.05
// still a MoneyAmount? -> false

// ---- ANSWER ----
// toJSON is a hook JSON.stringify calls to get a custom serializable form of an
// object; parsing does not reverse it, so the class identity is not restored.
