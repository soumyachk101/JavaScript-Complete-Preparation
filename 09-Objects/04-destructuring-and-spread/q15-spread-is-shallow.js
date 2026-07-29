/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q15
   ============================================================= */

// ---- QUESTION ----
// Why is a spread copy called a "shallow" copy?

// ---- EXPLANATION ----
// Spread copies each value one level deep. For a primitive that means a real
// independent value, but for an object or array it copies only the REFERENCE.
// So the copy and the original end up pointing at the very same nested objects.
// Common trap: editing copy.nested.something also changes original.nested.something,
// which produces bugs that look like a value is changing on its own.

// ---- CODE ----
const originalOrder = {
  orderId: "A-1",
  itemList: ["pen", "book"],
  shippingInfo: { city: "Delhi", express: true },
};

const copiedOrder = { ...originalOrder };

// Top-level primitive: fully independent.
copiedOrder.orderId = "A-2";
console.log("original orderId:", originalOrder.orderId);
console.log("copied   orderId:", copiedOrder.orderId);

// Nested object: shared reference.
console.log("same nested object?", originalOrder.shippingInfo === copiedOrder.shippingInfo);
copiedOrder.shippingInfo.express = false;
console.log("original express is now:", originalOrder.shippingInfo.express);

// Nested array behaves the same way.
copiedOrder.itemList.push("eraser");
console.log("original itemList:", originalOrder.itemList);

// ---- OUTPUT ----
// original orderId: A-1
// copied   orderId: A-2
// same nested object? true
// original express is now: false
// original itemList: [ 'pen', 'book', 'eraser' ]

// ---- ANSWER ----
// Because only the first level is copied; nested objects and arrays are shared
// by reference, so changing them through the copy also changes the original.
