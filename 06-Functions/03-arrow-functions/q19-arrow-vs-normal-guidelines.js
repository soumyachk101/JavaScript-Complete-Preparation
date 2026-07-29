/* =============================================================
   06-Functions / 03-arrow-functions / Q19
   ============================================================= */

// ---- QUESTION ----
// What are the practical guidelines for choosing an arrow function versus a normal function?

// ---- BEKKHA (Bangla) ----
// Arrow use koro: callback e (map/filter/setTimeout), choto one-liner e, ar jekhane outer `this` chai.
// Normal function use koro: object method, constructor, prototype method, ar jekhane `arguments` lagbe.
// Class er bhitore normal method default, kintu event handler er moto detach howa kaj e class field arrow.
// Common bug: shob jaygay arrow use kora "modern" bhebe -- object method ba constructor e eta
// silent bug toiri kore, error o dey na, shudhu undefined ashe.

// ---- CODE ----
const orderRecord = {
  orderId: "ORD-99",
  itemList: ["pen", "book"],
  // normal method: `this` correct
  describeOrder() {
    // arrow callback: outer `this` peye jay
    const labelList = this.itemList.map((itemName) => this.orderId + ":" + itemName);
    return labelList.join(" | ");
  },
};

console.log("method + arrow callback:", orderRecord.describeOrder());

// good arrow use: short pure helper
const toUpperLabel = (labelText) => labelText.toUpperCase();
console.log("short helper:", toUpperLabel("pending"));

// bad arrow use: object method
const badRecord = { orderId: "ORD-11", show: () => "id is " + this.orderId };
console.log("arrow as method (bad):", badRecord.show());

// normal function needed: arguments object
function countAllArgs() {
  return arguments.length;
}
console.log("normal fn arguments count:", countAllArgs(1, 2, 3, 4));

// ---- OUTPUT ----
// method + arrow callback: ORD-99:pen | ORD-99:book
// short helper: PENDING
// arrow as method (bad): id is undefined
// normal fn arguments count: 4

// ---- UTTOR (short answer) ----
// Callback, one-liner ar lexical `this` er jonno arrow; object method, constructor ar
// `arguments` er jonno normal function.
