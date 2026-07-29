/* =============================================================
   13-Async-Promises / 08-practice-async / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you simulate a network call that fetches a single user, and how do you
// handle the case where the user does not exist?

// ---- EXPLANATION ----
// A fake "request" is just a promise that settles after a timer, so a small
// delay(ms) helper plus a lookup in a local array behaves like a real fetch.
// Resolve when the record is found, reject when it is not, so the caller can
// use try/catch. The common trap is forgetting the reject path: if a missing
// user quietly resolves to undefined, the bug shows up much later in the code
// that reads user.name.

// ---- CODE ----
const fakeUsers = [
  { id: 1, name: "Ada Lovelace", role: "engineer" },
  { id: 2, name: "Grace Hopper", role: "admiral" },
  { id: 3, name: "Alan Turing", role: "researcher" },
];

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function fetchUserById(userId) {
  await delay(60);
  const foundUser = fakeUsers.find((user) => user.id === userId);
  if (!foundUser) {
    throw new Error("user " + userId + " not found");
  }
  return foundUser;
}

(async function main() {
  console.log("request start for user 2");
  const secondUser = await fetchUserById(2);
  console.log("received ->", secondUser.name, "|", secondUser.role);

  console.log("request start for user 99");
  try {
    const missingUser = await fetchUserById(99);
    console.log("received ->", missingUser.name);
  } catch (error) {
    console.log("caught ->", error.message);
  }

  console.log("done");
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Wrap setTimeout in a promise and resolve with the found record or reject with
// an Error, so callers can await it inside try/catch.
