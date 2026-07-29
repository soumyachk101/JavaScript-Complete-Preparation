/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q20
   ============================================================= */

// ---- QUESTION ----
// What is the difference between exhaustive and non-exhaustive branching, and
// why is a default `else` safer when new values appear later?

// ---- EXPLANATION ----
// Exhaustive means: there's a branch (or an else) for every possible case.
// Non-exhaustive means: some values don't match any branch -- the result is undefined.
// Today you might have 3 statuses, tomorrow the team might add a new one.
// With an else fallback, even a new value gets a safe/known result, no crash.
// Without an else, it silently returns undefined and the bug is caught much later.

// ---- CODE ----
function labelNonExhaustive(orderStatus) {
  if (orderStatus === "pending") {
    return "Waiting";
  } else if (orderStatus === "shipped") {
    return "Shipped";
  } else if (orderStatus === "delivered") {
    return "Delivered";
  }
}

function labelExhaustive(orderStatus) {
  if (orderStatus === "pending") {
    return "Waiting";
  } else if (orderStatus === "shipped") {
    return "Shipped";
  } else if (orderStatus === "delivered") {
    return "Delivered";
  } else {
    return "Unknown status: " + String(orderStatus);
  }
}

const statusList = ["pending", "delivered", "cancelled", undefined];
for (let index = 0; index < statusList.length; index++) {
  const orderStatus = statusList[index];
  console.log("status " + String(orderStatus) + " -> non-exhaustive:", labelNonExhaustive(orderStatus), "| exhaustive:", labelExhaustive(orderStatus));
}

try {
  const badLabel = labelNonExhaustive("cancelled");
  console.log("Trying badLabel.toUpperCase()...");
  console.log(badLabel.toUpperCase());
} catch (error) {
  console.log("Caught runtime error:", error.message);
}

// ---- OUTPUT ----
// status pending -> non-exhaustive: Waiting | exhaustive: Waiting
// status delivered -> non-exhaustive: Delivered | exhaustive: Delivered
// status cancelled -> non-exhaustive: undefined | exhaustive: Unknown status: cancelled
// status undefined -> non-exhaustive: undefined | exhaustive: Unknown status: undefined
// Trying badLabel.toUpperCase()...
// Caught runtime error: Cannot read properties of undefined (reading 'toUpperCase')

// ---- ANSWER ----
// Exhaustive branching covers every case, so it never silently returns undefined.
// Keeping a default else means new/unknown values get a safe result and bugs are caught sooner.
