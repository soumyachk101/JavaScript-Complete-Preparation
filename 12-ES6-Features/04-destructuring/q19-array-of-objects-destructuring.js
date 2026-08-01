/* =============================================================
   12-ES6-Features / 04-destructuring / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you pull specific fields out of the objects inside an array, either
// one at a time in a loop or several at once from fixed positions?

// ---- EXPLANATION ----
// An array pattern's slots are not limited to plain names - each slot can be an
// object pattern, so a single statement reaches into the object sitting at that
// position.
// In a for-of loop, destructuring the loop variable itself - for (const {
// field } of list) - names the fields you need without a separate object
// binding per iteration.
// Outside a loop, the same idea lets you unpack known positions in one line,
// such as { id: firstId } for element 0 and { id: secondId } for element 1.
// The trap is that this is still array destructuring underneath, so it is
// positional: an object pattern in slot 0 always reads element 0, no matter
// what that element's own data claims about ordering.

// ---- CODE ----
const orderList = [
  { id: "ORD-1", total: 450 },
  { id: "ORD-2", total: 120 },
  { id: "ORD-3", total: 990 },
];

// old way - loop with a plain object binding, then dot access inside
console.log("old way:");
for (const order of orderList) {
  console.log(" ", order.id, "->", order.total);
}

// new way - destructure the fields straight out of the loop variable
console.log("new way:");
for (const { id: orderId, total: orderTotal } of orderList) {
  console.log(" ", orderId, "->", orderTotal);
}

// destructuring specific fields from fixed positions in one pattern
const [{ id: firstOrderId }, { id: secondOrderId }] = orderList;
console.log("first two order ids:", firstOrderId, secondOrderId);

// combine with array rest to also keep the remaining objects untouched
const [{ total: firstOrderTotal }, ...remainingOrders] = orderList;
console.log("first total:", firstOrderTotal);
console.log("remaining order count:", remainingOrders.length);

// ---- OUTPUT ----
// old way:
//   ORD-1 -> 450
//   ORD-2 -> 120
//   ORD-3 -> 990
// new way:
//   ORD-1 -> 450
//   ORD-2 -> 120
//   ORD-3 -> 990
// first two order ids: ORD-1 ORD-2
// first total: 450
// remaining order count: 2

// ---- ANSWER ----
// Put an object pattern inside an array pattern's slot - or inside a for-of
// loop variable - to unpack fields from each element by position; it is still
// positional underneath, so the slot index decides which object gets read.
