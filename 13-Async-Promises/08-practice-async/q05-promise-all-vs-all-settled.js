/* =============================================================
   13-Async-Promises / 08-practice-async / Q05
   ============================================================= */

// ---- QUESTION ----
// One user request out of three fails. What is the difference between
// Promise.all and Promise.allSettled here?

// ---- EXPLANATION ----
// Promise.all is all-or-nothing: the first rejection rejects the whole thing and
// the successful results are thrown away. Promise.allSettled never rejects; it
// resolves with one descriptor per input, each having status "fulfilled" with a
// value or "rejected" with a reason.
// Use all when you need every piece, allSettled when partial data is useful.
// The trap is that the other requests still run to completion in both cases -
// Promise.all does not cancel anything, it only stops waiting.

// ---- CODE ----
const fakeUsers = [
  { id: 1, name: "Ada Lovelace" },
  { id: 3, name: "Alan Turing" },
];

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function fetchUserById(userId) {
  await delay(40);
  const foundUser = fakeUsers.find((user) => user.id === userId);
  if (!foundUser) {
    throw new Error("user " + userId + " not found");
  }
  return foundUser.name;
}

const requestedIds = [1, 2, 3];

(async function main() {
  try {
    const strictResults = await Promise.all(requestedIds.map((userId) => fetchUserById(userId)));
    console.log("Promise.all resolved:", strictResults.join(", "));
  } catch (error) {
    console.log("Promise.all rejected ->", error.message);
  }

  const settledResults = await Promise.allSettled(requestedIds.map((userId) => fetchUserById(userId)));
  for (const outcome of settledResults) {
    if (outcome.status === "fulfilled") {
      console.log("fulfilled ->", outcome.value);
    } else {
      console.log("rejected  ->", outcome.reason.message);
    }
  }

  const usableNames = settledResults
    .filter((outcome) => outcome.status === "fulfilled")
    .map((outcome) => outcome.value);
  console.log("kept", usableNames.length, "of", requestedIds.length, "results");
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Promise.all rejects on the first failure and loses the good results;
// Promise.allSettled always resolves and reports each outcome separately.
