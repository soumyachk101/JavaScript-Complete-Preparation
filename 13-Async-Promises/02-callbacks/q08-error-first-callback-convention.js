/* =============================================================
   13-Async-Promises / 02-callbacks / Q08
   ============================================================= */

// ---- QUESTION ----
// What is the Node.js error-first callback convention?

// ---- EXPLANATION ----
// By convention an async callback is called as callback(error, result).
// On success the first argument is null and the result follows.
// On failure the first argument is an Error object and the result is
// undefined, so nothing downstream is tempted to use garbage data.
// The trap: the callback is still called on failure - it is not "skipped", so
// you must check the error argument yourself before touching the result.

// ---- CODE ----
function delay(milliseconds, delayCallback) {
  setTimeout(delayCallback, milliseconds);
}

const userRecords = { 7: { userId: 7, userName: "Priya" } };

function fetchUserRecord(userId, resultCallback) {
  delay(10, function respond() {
    const foundRecord = userRecords[userId];
    if (!foundRecord) {
      resultCallback(new Error("no user with id " + userId), undefined);
      return;
    }
    resultCallback(null, foundRecord);
  });
}

fetchUserRecord(7, function handleFoundUser(fetchError, userRecord) {
  console.log("success case | error is null ->", fetchError === null);
  console.log("success case | user name    ->", userRecord.userName);
});

fetchUserRecord(99, function handleMissingUser(fetchError, userRecord) {
  console.log("failure case | error message ->", fetchError.message);
  console.log("failure case | result is undefined ->", userRecord === undefined);
});

// ---- OUTPUT ----
// success case | error is null -> true
// success case | user name    -> Priya
// failure case | error message -> no user with id 99
// failure case | result is undefined -> true

// ---- ANSWER ----
// Error-first means callback(error, result): error is null on success and an
// Error on failure, and the callback fires either way.
