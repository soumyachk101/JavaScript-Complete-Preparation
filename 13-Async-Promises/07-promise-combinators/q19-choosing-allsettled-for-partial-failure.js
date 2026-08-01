/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q19
   ============================================================= */

// ---- QUESTION ----
// When sending the same reminder email to five users, and it is fine if a
// couple of addresses bounce, which combinator should drive the batch?

// ---- EXPLANATION ----
// Promise.all is the wrong tool here: one bad email address would reject the
// whole batch and lose the confirmation for every user who succeeded.
// Promise.allSettled never rejects, so every send finishes, and the code can
// count successes and failures afterwards and only retry the failed ones.
// Rule of thumb: use Promise.all when a single failure should invalidate the
// whole operation, and Promise.allSettled when partial success is still useful.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error(errorMessage)), milliseconds);
  });
}

function sendReminderEmail(userEmail) {
  const knownBadAddresses = ["carol@example.com", "erin@example.com"];
  if (knownBadAddresses.includes(userEmail)) {
    return failAfter(15, userEmail + " bounced");
  }
  return delay(15, userEmail + " sent");
}

async function main() {
  const userEmails = ["alice@example.com", "bob@example.com", "carol@example.com", "dave@example.com", "erin@example.com"];

  const settledEntries = await Promise.allSettled(userEmails.map((userEmail) => sendReminderEmail(userEmail)));

  const sentCount = settledEntries.filter((entry) => entry.status === "fulfilled").length;
  const failedAddresses = settledEntries
    .filter((entry) => entry.status === "rejected")
    .map((entry) => entry.reason.message);

  console.log("sent   :", sentCount, "of", userEmails.length);
  console.log("bounced:", failedAddresses.join(", "));
  console.log("batch still completed instead of aborting:", settledEntries.length === userEmails.length);
}

main();

// ---- OUTPUT ----
// sent   : 3 of 5
// bounced: carol@example.com bounced, erin@example.com bounced
// batch still completed instead of aborting: true

// ---- ANSWER ----
// Choose Promise.allSettled over Promise.all whenever the good results are
// still worth keeping even when some of the tasks fail.
