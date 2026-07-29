/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you build an ID generator that never hands out the same ID twice?

// ---- EXPLANATION ----
// A static field lives on the class itself, not on each instance, so every
// instance shares the one counter.
// The constructor reads the shared counter, bumps it, and stores the result as a
// normal instance field, so each object keeps its own frozen-in ID.
// The trap is writing this.nextId instead of TicketOrder.nextId -> that creates a
// fresh per-object counter and every ticket gets ID 1.

// ---- CODE ----
class TicketOrder {
  static nextId = 1;

  constructor(customerName) {
    this.orderId = TicketOrder.nextId;
    TicketOrder.nextId = TicketOrder.nextId + 1;
    this.customerName = customerName;
  }
}

const firstOrder = new TicketOrder("Soumya");
const secondOrder = new TicketOrder("Riya");
const thirdOrder = new TicketOrder("Arjun");

console.log("first order id:", firstOrder.orderId, "for", firstOrder.customerName);
console.log("second order id:", secondOrder.orderId, "for", secondOrder.customerName);
console.log("third order id:", thirdOrder.orderId, "for", thirdOrder.customerName);
console.log("counter now sitting on the class:", TicketOrder.nextId);
console.log("does the instance own the counter?", Object.hasOwn(firstOrder, "nextId"));

// ---- OUTPUT ----

// ---- ANSWER ----
// One static field shared by the whole class acts as the counter, and each new
// instance copies the current value into its own ID field.
