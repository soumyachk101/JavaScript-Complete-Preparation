/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q09
   ============================================================= */

// ---- QUESTION ----
// What does a .catch() handler return to the rest of the chain?

// ---- EXPLANATION ----
// Whatever the handler returns becomes the fulfilled value of the next step,
// which is how you supply a default when an optional request fails.
// If the handler returns nothing, the next step receives undefined - still a
// fulfillment, not a rejection.
// The trap is using a fallback for a required value: the chain then continues
// happily with fake data and the real failure disappears from the logs.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function loadThemePreference(userId) {
  return delay(10).then(() => {
    throw new Error("preference service is down for user " + userId);
  });
}

loadThemePreference(1)
  .catch((error) => {
    console.log("falling back because:", error.message);
    return "light";
  })
  .then((themeName) => console.log("theme actually used:", themeName))
  .then(() => loadThemePreference(2))
  .catch((error) => {
    console.log("handler returns nothing after:", error.message);
  })
  .then((valueFromEmptyHandler) => {
    console.log("next step received:", valueFromEmptyHandler);
    console.log("chain state is fulfilled, not rejected:", true);
  });

// ---- OUTPUT ----

// ---- ANSWER ----
// A .catch() handler's return value becomes the next step's fulfilled value,
// so it turns a rejection into a normal result - useful only for optional data.
