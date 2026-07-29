/* =============================================================
   06-Functions / 01-function-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// If the same function name is declared twice in one scope, which one runs?

// ---- EXPLANATION ----
// Writing `function sameName()` twice in the same scope doesn't throw an error -
// the last declaration silently replaces the earlier one.
// This is because both are hoisted to the top, and the later one wins.
// This is why, in a large file, copy-pasting a function twice
// can make it seem like the old one "isn't working" - it's actually been overwritten.
// Using `const` would at least give a SyntaxError - so const is safer.

// ---- CODE ----
function sendNotification(messageText) {
  return "OLD version: " + messageText;
}

function sendNotification(messageText) {
  return "NEW version: " + messageText;
}

console.log(sendNotification("order shipped"));

let deliveryCharge = function () {
  return 40;
};

console.log("before ->", deliveryCharge());

deliveryCharge = function () {
  return 0;
};

console.log("after ->", deliveryCharge());

// ---- OUTPUT ----
// NEW version: order shipped
// before -> 40
// after -> 0

// ---- ANSWER ----
// The last declaration wins, silently overwriting the earlier one with no warning.
