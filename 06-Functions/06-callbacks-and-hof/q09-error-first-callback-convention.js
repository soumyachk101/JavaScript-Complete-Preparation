/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the Node.js error-first callback convention, and how do you write a function that follows it?

// ---- EXPLANATION ----
// In the Node style, a callback's first parameter is always an error: callback(error, data).
// If the work succeeds, error is null, and data is present; if it fails, error is an Error object.
// Why this rule: try/catch doesn't work for async work, so the error has to be passed alongside the data.
// Common bug: writing callback(data) on the success path - then data ends up
// in the error slot and the caller thinks it failed.
// Another bug: not returning after sending an error causes the success
// callback below to also run - a double call.

// ---- CODE ----
const userDatabase = {
  1: { userId: 1, userName: "Soumya" },
  2: { userId: 2, userName: "Rahim" }
};

function fetchUserData(userId, resultCallback) {
  setTimeout(function lookUpUser() {
    const foundUser = userDatabase[userId];
    if (!foundUser) {
      resultCallback(new Error("user not found for id " + userId), null);
      return; // important: stop here, otherwise both branches fire
    }
    resultCallback(null, foundUser);
  }, 50);
}

console.log("asking for user 1 ...");
fetchUserData(1, function handleUser(fetchError, userData) {
  if (fetchError) {
    console.log("error branch:", fetchError.message);
    return;
  }
  console.log("success branch, userName is:", userData.userName);
});

console.log("asking for user 99 ...");
fetchUserData(99, (fetchError, userData) => {
  if (fetchError) {
    console.log("error branch:", fetchError.message);
    return;
  }
  console.log("success branch, userName is:", userData.userName);
});

console.log("both requests are pending, sync code finished");

// ---- OUTPUT ----
// asking for user 1 ...
// asking for user 99 ...
// both requests are pending, sync code finished
// success branch, userName is: Soumya
// error branch: user not found for id 99

// ---- ANSWER ----
// Node convention: callback(error, data) - error is null on success.
// Don't forget to return after sending an error.
