// Helper ES module: half of a circular import pair. Import it first.

import { customerLabel, describeCustomer } from "./circular-customers.mjs";

console.log("[orders] module body starts");

export const orderLabel = "ORDER-1001";

export function describeOrder() {
  return orderLabel + " for " + describeCustomer();
}

console.log("[orders] customerLabel is now:", customerLabel);
console.log("[orders] module body ends");
