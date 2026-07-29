/* =============================================================
   13-Async-Promises / 03-promise-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// What are the three states of a promise, and how does a promise move between them?

// ---- EXPLANATION ----
// Every promise is in exactly one of three states: pending, fulfilled or rejected.
// It starts pending, and calling resolve moves it to fulfilled while calling
// reject moves it to rejected. Both of those count as "settled".
// The trap is thinking a promise can go back to pending or switch sides after
// settling - the move is one way and permanent.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

let uploadState = "pending";
const uploadPromise = new Promise(function (resolve) {
  setTimeout(function () {
    resolve("upload complete");
  }, 10);
});
uploadPromise.then(function () {
  uploadState = "fulfilled";
});

let loginState = "pending";
const loginPromise = new Promise(function (resolve, reject) {
  setTimeout(function () {
    reject(new Error("wrong password"));
  }, 10);
});
loginPromise.catch(function () {
  loginState = "rejected";
});

console.log("uploadState at creation :", uploadState);
console.log("loginState at creation  :", loginState);

delay(40).then(function () {
  console.log("uploadState after wait  :", uploadState);
  console.log("loginState after wait   :", loginState);
});

// ---- OUTPUT ----
// uploadState at creation : pending
// loginState at creation  : pending
// uploadState after wait  : fulfilled
// loginState after wait   : rejected

// ---- ANSWER ----
// A promise is pending, fulfilled or rejected; resolve moves it to fulfilled and
// reject moves it to rejected, and that transition happens only once.
