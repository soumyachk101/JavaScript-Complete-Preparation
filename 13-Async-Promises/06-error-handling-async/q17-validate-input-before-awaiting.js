/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q17
   ============================================================= */

// ---- QUESTION ----
// Why should you validate arguments before starting the async work?

// ---- EXPLANATION ----
// A guard clause at the top of the function rejects bad input immediately,
// before any timer, connection or retry loop has been started.
// That saves the wasted round trip and produces a precise message such as
// "userId must be a positive number" instead of a confusing downstream error.
// The trap is validating after the await: by then you have already paid for
// the slow call and may have to undo half finished work.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

let expensiveCallCount = 0;

async function fetchUserProfile(userId) {
  expensiveCallCount = expensiveCallCount + 1;
  await delay(10);
  return { userId: userId, userName: "Ada" };
}

async function loadProfileValidatedEarly(userId) {
  if (typeof userId !== "number" || userId <= 0) {
    throw new Error("userId must be a positive number");
  }
  return fetchUserProfile(userId);
}

async function loadProfileValidatedLate(userId) {
  const profile = await fetchUserProfile(userId);
  if (typeof userId !== "number" || userId <= 0) {
    throw new Error("userId must be a positive number");
  }
  return profile;
}

(async function main() {
  try {
    await loadProfileValidatedEarly(-1);
  } catch (error) {
    console.log("early guard rejected:", error.message);
  }
  console.log("expensive calls after early guard:", expensiveCallCount);

  try {
    await loadProfileValidatedLate(-1);
  } catch (error) {
    console.log("late guard rejected:", error.message);
  }
  console.log("expensive calls after late guard:", expensiveCallCount);

  const goodProfile = await loadProfileValidatedEarly(1);
  console.log("valid input still works:", goodProfile.userName);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Validate first so bad input fails instantly with a clear message and no
// pointless async work is started or has to be undone.
