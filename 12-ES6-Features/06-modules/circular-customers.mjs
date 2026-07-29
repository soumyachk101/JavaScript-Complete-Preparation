// Helper ES module: the other half of the circular import pair.

import { orderLabel, describeOrder } from "./circular-orders.mjs";

console.log("[customers] module body starts");

try {
  // orderLabel is declared with const in a module that has NOT finished
  // running yet, so it is still in its temporal dead zone.
  console.log("[customers] orderLabel during load:", orderLabel);
} catch (error) {
  console.log("[customers] reading orderLabel too early ->", error.constructor.name);
}

export const customerLabel = "CUSTOMER-7";

export function describeCustomer() {
  // Called later, when every module has finished loading, so this is safe.
  return customerLabel + " (last order " + orderLabel + ")";
}

console.log("[customers] describeOrder is a", typeof describeOrder, "already");
console.log("[customers] module body ends");
