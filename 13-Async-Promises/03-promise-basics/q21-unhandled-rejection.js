/* =============================================================
   13-Async-Promises / 03-promise-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// What is an unhandled rejection, and how can you observe one safely in Node?

// ---- EXPLANATION ----
// A rejected promise with no .catch anywhere in its chain is an unhandled rejection.
// By default Node prints an error and kills the process with a non-zero exit code.
// Node emits an "unhandledRejection" event first, so you can listen for it, log the
// reason and keep the process alive - that is how this file demonstrates the
// problem without crashing.
// The trap is treating that listener as a fix; it is a last-resort safety net, and
// the real fix is a .catch on the chain.

// ---- CODE ----
process.on("unhandledRejection", function (failureReason) {
  console.log("safety net caught  :", failureReason.message);
});

const forgottenPromise = new Promise(function (resolve, reject) {
  reject(new Error("nobody attached a catch"));
});

console.log("created a rejected promise with no catch");
console.log("is a promise       :", forgottenPromise instanceof Promise);

const properlyHandled = Promise.reject(new Error("this one has a catch"));
properlyHandled.catch(function (failureReason) {
  console.log("handled normally   :", failureReason.message);
});

console.log("end of synchronous code");

// ---- OUTPUT ----
// created a rejected promise with no catch
// is a promise       : true
// end of synchronous code
// handled normally   : this one has a catch
// safety net caught  : nobody attached a catch

// ---- ANSWER ----
// An unhandled rejection is a rejected promise with no catch; Node fires the
// "unhandledRejection" event before crashing, so a listener can log it safely.
