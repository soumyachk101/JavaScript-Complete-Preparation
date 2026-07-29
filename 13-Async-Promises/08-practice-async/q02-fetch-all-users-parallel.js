/* =============================================================
   13-Async-Promises / 08-practice-async / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you fetch many users at once with Promise.all, and what does the
// resolved value look like?

// ---- EXPLANATION ----
// Promise.all takes an array of promises and resolves with an array of results
// in the SAME order as the input, no matter which promise settled first.
// Every request is already running before Promise.all is called - the array is
// built first, so the work overlaps. The common trap is thinking Promise.all
// starts the work; it only waits. If one promise rejects, the whole thing
// rejects immediately with that first error.

// ---- CODE ----
const fakeUsers = [
  { id: 1, name: "Ada Lovelace" },
  { id: 2, name: "Grace Hopper" },
  { id: 3, name: "Alan Turing" },
  { id: 4, name: "Katherine Johnson" },
];

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function fetchUserById(userId) {
  // Later ids answer FASTER, so finish order differs from input order.
  await delay(120 - userId * 20);
  console.log("  settled request for id", userId);
  return fakeUsers.find((user) => user.id === userId);
}

(async function main() {
  const requestedIds = [1, 2, 3, 4];
  const pendingRequests = requestedIds.map((userId) => fetchUserById(userId));
  console.log("all requests started, count:", pendingRequests.length);

  const loadedUsers = await Promise.all(pendingRequests);
  console.log("resolved order:", loadedUsers.map((user) => user.name).join(", "));
  console.log("matches input order:", loadedUsers.every((user, position) => user.id === requestedIds[position]));
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Promise.all waits for an array of already-running promises and gives back the
// results in input order, not completion order.
