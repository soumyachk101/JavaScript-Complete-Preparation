/* =============================================================
   13-Async-Promises / 08-practice-async / Q04
   ============================================================= */

// ---- QUESTION ----
// Why is `for (const id of ids) await fetch(id)` slower than
// `await Promise.all(ids.map(fetch))`, and when is the slow version correct?

// ---- EXPLANATION ----
// A for..of loop with await pauses the whole loop body on every iteration, so
// request number two does not even start until number one is finished.
// The map version creates all promises first, so the timers run at the same
// time, and Promise.all just waits for the last one.
// The trap is that .map with an async callback returns promises, not values -
// forgetting Promise.all leaves you with an array of pending promises. Keep the
// loop only when each step needs the previous step's result, or when you must
// avoid hammering a server.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function fetchProfile(userId) {
  await delay(100);
  return "profile-" + userId;
}

const userIds = [10, 11, 12];

(async function main() {
  const loopStart = Date.now();
  const loopProfiles = [];
  for (const userId of userIds) {
    loopProfiles.push(await fetchProfile(userId));
  }
  const loopMs = Date.now() - loopStart;
  console.log("loop profiles:", loopProfiles.join(", "));

  const mappedStart = Date.now();
  const mappedProfiles = await Promise.all(userIds.map((userId) => fetchProfile(userId)));
  const mappedMs = Date.now() - mappedStart;
  console.log("mapped profiles:", mappedProfiles.join(", "));

  console.log("promise.all was faster:", mappedMs < loopMs);

  const forgottenAwait = userIds.map((userId) => fetchProfile(userId));
  console.log("without Promise.all you hold:", typeof forgottenAwait[0], forgottenAwait[0] instanceof Promise);
  await Promise.all(forgottenAwait);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// await inside a loop serialises the work; map plus Promise.all overlaps it.
// Keep the loop only when each iteration depends on the previous one.
