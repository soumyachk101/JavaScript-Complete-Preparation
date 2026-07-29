/* =============================================================
   12-ES6-Features / 06-modules / Q16
   ============================================================= */

// ---- QUESTION ----
// What happens when two modules import each other?

// ---- EXPLANATION ----
// The loader does not loop forever: it links both modules first, then evaluates
// them, and the second module sees the first one only half finished.
// Function declarations are hoisted during linking, so calling a function later
// is safe, but reading a const or let from a module still being evaluated hits
// its temporal dead zone and throws ReferenceError.
// Trap: a circular pair usually means the shared piece belongs in a third
// module - fix the design instead of shuffling import lines.

// ---- CODE ----
// circular-orders.mjs imports circular-customers.mjs, which imports it back.

(async function main() {
  console.log("importing circular-orders.mjs ...");

  const ordersModule = await import("./circular-orders.mjs");

  console.log("both modules finished loading");
  console.log("describeOrder() ->", ordersModule.describeOrder());

  const customersModule = await import("./circular-customers.mjs");
  console.log("describeCustomer() ->", customersModule.describeCustomer());
})();

// ---- OUTPUT ----
// importing circular-orders.mjs ...
// [customers] module body starts
// [customers] reading orderLabel too early -> ReferenceError
// [customers] describeOrder is a function already
// [customers] module body ends
// [orders] module body starts
// [orders] customerLabel is now: CUSTOMER-7
// [orders] module body ends
// both modules finished loading
// describeOrder() -> ORDER-1001 for CUSTOMER-7 (last order ORDER-1001)
// describeCustomer() -> CUSTOMER-7 (last order ORDER-1001)

// ---- ANSWER ----
// Circular imports resolve, but the module evaluated second sees the other one
// unfinished: hoisted functions work, const and let bindings throw.
