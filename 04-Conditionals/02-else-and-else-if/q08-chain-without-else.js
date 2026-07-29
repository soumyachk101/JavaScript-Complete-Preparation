/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q08
   ============================================================= */

// ---- QUESTION ----
// What happens when an `if / else if` chain has no final `else` and none of
// the conditions are true?

// ---- EXPLANATION ----
// Without an else, if no condition matches, ABSOLUTELY nothing runs.
// JS doesn't throw an error, it just silently moves to the line after the chain.
// This "silent nothing" is one of the most annoying bugs for beginners.
// Here deliveryStatus is an unknown value, so no message prints at all.
// As proof, a flag variable is kept, and it stays unchanged.

// ---- CODE ----
const deliveryStatus = "returned";
console.log("deliveryStatus =", deliveryStatus);

let messageShown = false;

if (deliveryStatus === "pending") {
  messageShown = true;
  console.log("Order is pending");
} else if (deliveryStatus === "shipped") {
  messageShown = true;
  console.log("Order has been shipped");
} else if (deliveryStatus === "delivered") {
  messageShown = true;
  console.log("Order has been delivered");
}

console.log("The line after the chain is running");
console.log("messageShown =", messageShown);

if (!messageShown) {
  console.log("No branch ran, an else fallback was needed");
}

// ---- OUTPUT ----
// deliveryStatus = returned
// The line after the chain is running
// messageShown = false
// No branch ran, an else fallback was needed

// ---- ANSWER ----
// If no condition matches and there's no else, nothing runs, and there's no error either.
// So it's usually safe to keep a final else fallback to catch unknown cases.
