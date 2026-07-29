/* =============================================================
   06-Functions / 03-arrow-functions / Q19
   ============================================================= */

// ---- QUESTION ----
// What are the practical guidelines for choosing an arrow function versus a normal function?

// ---- EXPLANATION ----
// Use arrow: in callbacks (map/filter/setTimeout), for short one-liners, and where you want the outer `this`.
// Use normal function: for object methods, constructors, prototype methods, and where `arguments` is needed.
// Inside a class, a normal method is the default, but for detachable things
// like event handlers, a class field arrow is used.
// Common bug: using arrow everywhere thinking it's "modern" -- in an object
// method or constructor, this creates a silent bug, doesn't even throw an error, just gives undefined.

// ---- CODE ----
const orderRecord = {
  orderId: "ORD-99",
  itemList: ["pen", "book"],
  // normal method: `this` is correct
  describeOrder() {
    // arrow callback: gets the outer `this`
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

// ---- ANSWER ----
// Use arrow for callbacks, one-liners, and lexical `this`; use normal
// functions for object methods, constructors, and where `arguments` is needed.
