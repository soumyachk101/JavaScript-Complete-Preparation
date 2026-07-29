/* =============================================================
   05-Loops / 04-break-continue / Q11
   ============================================================= */

// ---- QUESTION ----
// What does a labeled continue do in a nested loop?

// ---- EXPLANATION ----
// A plain continue only skips to the next turn of the loop it sits in, which is
// the inner loop. A labeled continue jumps to the next turn of the labeled outer
// loop instead, abandoning the rest of the inner loop completely.
// So "continue outerLabel" means: stop working on this outer item, move to the
// next outer item right now.
// Real-world use: skip a whole order the moment one of its lines is invalid.

// ---- CODE ----
const customerOrders = [
  { orderId: "A1", items: [3, 5, 2] },
  { orderId: "A2", items: [4, -1, 9] },
  { orderId: "A3", items: [6, 7] },
];

orderLoop:
for (const currentOrder of customerOrders) {
  for (const currentQuantity of currentOrder.items) {
    if (currentQuantity < 0) {
      console.log("bad quantity found, skipping order:", currentOrder.orderId);
      continue orderLoop;
    }
    console.log(currentOrder.orderId, "quantity ok:", currentQuantity);
  }
  console.log("order accepted:", currentOrder.orderId);
}

// ---- OUTPUT ----
// A1 quantity ok: 3
// A1 quantity ok: 5
// A1 quantity ok: 2
// order accepted: A1
// A2 quantity ok: 4
// bad quantity found, skipping order: A2
// A3 quantity ok: 6
// A3 quantity ok: 7
// order accepted: A3

// ---- ANSWER ----
// A labeled continue skips the rest of the inner loop and starts the next
// iteration of the labeled outer loop.
