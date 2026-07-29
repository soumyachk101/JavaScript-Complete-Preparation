/* =============================================================
   09-Objects / 02-methods-and-this / Q04
   ============================================================= */

// ---- QUESTION ----
// If the same function is attached to two different objects, what is `this` in each call?

// ---- EXPLANATION ----
// this isn't tied to the function, it's tied to the call.
// If the same function is attached to two objects, this becomes whichever
// object was used to call it.
// This is the "call site decides this" rule. Understanding this rule
// clears up most other this-related bugs.
// So you can't tell what this is just by looking at the function's code — you need to look at the call.

// ---- CODE ----
function describeDevice() {
  return "I am " + this.deviceName + ", price " + this.price;
}

const phoneDevice = { deviceName: "Phone", price: 20000, describe: describeDevice };
const tabletDevice = { deviceName: "Tablet", price: 30000, describe: describeDevice };

console.log(phoneDevice.describe());
console.log(tabletDevice.describe());
console.log("same function? ->", phoneDevice.describe === tabletDevice.describe);

// ---- OUTPUT ----
// I am Phone, price 20000
// I am Tablet, price 30000
// same function? -> true

// ---- ANSWER ----
// this comes from the call site, so the same function gets a different this on each object.
