/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q14
   ============================================================= */

// ---- QUESTION ----
// Make a true deep copy of a nested array with structuredClone, and compare it
// with the older JSON.parse(JSON.stringify(value)) trick.

// ---- EXPLANATION ----
// structuredClone is a built-in that copies every level, so nothing stays shared.
// It keeps Date objects, Map, Set, RegExp and even circular references intact.
// The JSON round-trip also copies deeply, but it silently damages data: undefined
// and functions disappear, and a Date turns into a plain string.
// Trap: structuredClone refuses functions and throws a DataCloneError, so it is
// for plain data only - and JSON.stringify simply throws on a circular structure.

// ---- CODE ----
const orderRecord = {
  orderId: 7,
  placedOn: new Date("2024-03-11T00:00:00.000Z"),
  items: [{ itemName: "lamp", tags: ["home", "light"] }],
  couponCode: undefined,
};

const clonedOrder = structuredClone(orderRecord);
clonedOrder.items[0].tags.push("sale");

console.log("Step 1 - clone tags   :", clonedOrder.items[0].tags);
console.log("Step 1 - original tags:", orderRecord.items[0].tags);

console.log("Step 2 - placedOn is still a Date?", clonedOrder.placedOn instanceof Date);
console.log("Step 2 - placedOn value:", clonedOrder.placedOn.toISOString());
console.log("Step 2 - couponCode key kept?", "couponCode" in clonedOrder);

// The JSON round-trip damages the same data
const jsonCopiedOrder = JSON.parse(JSON.stringify(orderRecord));
console.log("Step 3 - JSON placedOn is a Date?", jsonCopiedOrder.placedOn instanceof Date);
console.log("Step 3 - JSON placedOn value:", jsonCopiedOrder.placedOn);
console.log("Step 3 - JSON couponCode key kept?", "couponCode" in jsonCopiedOrder);

// structuredClone handles a circular reference, JSON does not
const circularBox = { label: "outer" };
circularBox.itself = circularBox;
console.log("Step 4 - cloned circular label:", structuredClone(circularBox).itself.label);
try {
  JSON.stringify(circularBox);
} catch (err) {
  console.log("Step 4 - JSON on circular:", err.constructor.name);
}

// structuredClone refuses functions
try {
  structuredClone({ calculate: function () { return 1; } });
} catch (err) {
  console.log("Step 5 - cloning a function:", err.name);
}

// ---- OUTPUT ----
// Step 1 - clone tags   : [ 'home', 'light', 'sale' ]
// Step 1 - original tags: [ 'home', 'light' ]
// Step 2 - placedOn is still a Date? true
// Step 2 - placedOn value: 2024-03-11T00:00:00.000Z
// Step 2 - couponCode key kept? true
// Step 3 - JSON placedOn is a Date? false
// Step 3 - JSON placedOn value: 2024-03-11T00:00:00.000Z
// Step 3 - JSON couponCode key kept? false
// Step 4 - cloned circular label: outer
// Step 4 - JSON on circular: TypeError
// Step 5 - cloning a function: DataCloneError

// ---- ANSWER ----
// structuredClone makes a real deep copy and keeps Dates, undefined and cycles.
// The JSON trick also copies deeply but drops undefined/functions and flattens Dates.
