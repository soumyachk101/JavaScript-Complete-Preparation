/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q20
   ============================================================= */

// ---- QUESTION ----
// Putting it all together: what does a well-throwing function look like once
// it uses guard clauses, typed errors, helpful messages and a trailing throw?

// ---- EXPLANATION ----
// This recap combines everything from this folder: guard clauses ordered from
// existence to type to business rule, TypeError for wrong-kind-of-value versus
// plain Error for a broken rule, messages that name the function/field/value,
// and a final trailing throw for a case the switch never anticipated.
// Nothing here is a new idea - it is the same techniques from q06-q19 used
// together in one realistic function instead of one at a time.
// The trap: skipping any one layer (say, going straight to business rules
// without checking type first) reintroduces the exact bugs those layers exist
// to prevent.

// ---- CODE ----
function applyShippingMethod(order, method) {
  // 1. existence guard
  if (order === undefined || order === null) {
    throw new Error("applyShippingMethod: order is required");
  }
  // 2. type guard, TypeError because the wrong kind of value was passed
  if (typeof method !== "string") {
    throw new TypeError(`applyShippingMethod: method must be a string, got ${typeof method}`);
  }

  // 3. business rule via switch, with a trailing throw for the unhandled case
  switch (method) {
    case "standard":
      return { ...order, shippingCost: 5 };
    case "express":
      return { ...order, shippingCost: 15 };
    case "overnight":
      return { ...order, shippingCost: 30 };
    default:
      // helpful message: what, where, how to fix
      throw new Error(
        `applyShippingMethod: unknown method '${method}', expected one of standard/express/overnight`
      );
  }
}

const order = { id: "ORD-1", itemCount: 3 };

console.log(applyShippingMethod(order, "express"));

try {
  applyShippingMethod(undefined, "express");
} catch (error) {
  console.log(`rejected (${error.constructor.name}):`, error.message);
}

try {
  applyShippingMethod(order, 42);
} catch (error) {
  console.log(`rejected (${error.constructor.name}):`, error.message);
}

try {
  applyShippingMethod(order, "teleport");
} catch (error) {
  console.log(`rejected (${error.constructor.name}):`, error.message);
}

// ---- OUTPUT ----
// { id: 'ORD-1', itemCount: 3, shippingCost: 15 }
// rejected (Error): applyShippingMethod: order is required
// rejected (TypeError): applyShippingMethod: method must be a string, got number
// rejected (Error): applyShippingMethod: unknown method 'teleport', expected one of standard/express/overnight

// ---- ANSWER ----
// Layer the techniques: existence guard, then typed guard, then business-rule
// switch with a trailing throw - each layer catches what the ones before it
// cannot.
