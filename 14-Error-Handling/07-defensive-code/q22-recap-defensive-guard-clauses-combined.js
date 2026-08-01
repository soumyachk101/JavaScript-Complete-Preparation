/* =============================================================
   14-Error-Handling / 07-defensive-code / Q22
   ============================================================= */

// ---- QUESTION ----
// Putting it together: what does one small function look like once it uses
// boundary validation, narrow try blocks, safe defaults and logged context
// all at once?

// ---- EXPLANATION ----
// This recap combines the techniques from this folder into one realistic
// function: validate untrusted input at the boundary, guard division by zero,
// keep the try block narrow around only the risky JSON parse, log context on
// failure instead of swallowing it, and fall back to sensible defaults via
// optional chaining and nullish coalescing.
// Nothing here is new - it is q01-q21 used together instead of in isolation,
// which is closer to what a real defensive function actually looks like.
// The trap: skipping any single layer reopens exactly the bug that layer was
// added to close - defensive code is cumulative, not a pick-one menu.

// ---- CODE ----
function summariseOrder(rawOrderJson) {
  // boundary validation
  if (typeof rawOrderJson !== "string") {
    throw new TypeError("summariseOrder: rawOrderJson must be a string");
  }

  // narrow try block around only the risky parse
  let order;
  try {
    order = JSON.parse(rawOrderJson);
  } catch (error) {
    console.log(`summariseOrder: could not parse order JSON (${error.message})`);
    return null;
  }

  // safe defaults via optional chaining + nullish coalescing
  const itemCount = order.items?.length ?? 0;
  const customerCity = order.customer?.address?.city ?? "unknown city";

  // guard division by zero
  if (itemCount === 0) {
    return `order for ${customerCity}: no items, average price unavailable`;
  }
  const averagePrice = order.totalPrice / itemCount;

  return `order for ${customerCity}: ${itemCount} item(s), average price ${averagePrice}`;
}

console.log(
  summariseOrder(
    JSON.stringify({
      items: [{ id: 1 }, { id: 2 }],
      totalPrice: 40,
      customer: { address: { city: "Leeds" } },
    })
  )
);

console.log(summariseOrder(JSON.stringify({ items: [], totalPrice: 0 })));

console.log(summariseOrder("{not valid json}"));

try {
  summariseOrder(42);
} catch (error) {
  console.log(`rejected (${error.constructor.name}):`, error.message);
}

// ---- OUTPUT ----
// order for Leeds: 2 item(s), average price 20
// order for unknown city: no items, average price unavailable
// summariseOrder: could not parse order JSON (Expected property name or '}' in JSON at position 1 (line 1 column 2))
// null
// rejected (TypeError): summariseOrder: rawOrderJson must be a string

// ---- ANSWER ----
// Combine boundary validation, narrow try blocks, logged context and safe
// defaults in one function - each layer covers what the others do not.
