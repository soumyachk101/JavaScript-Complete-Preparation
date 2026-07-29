/* =============================================================
   13-Async-Promises / 03-promise-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you signal failure from inside `new Promise`, and what reaches the caller?

// ---- EXPLANATION ----
// Calling reject(reason) puts the promise in the rejected state and the reason is
// passed to .catch. By convention the reason should be an Error object so the
// caller gets a message and a stack.
// The trap is calling reject with a plain string: it still works, but you lose the
// message property that most error-handling code expects.
// Also note that reject does not stop the executor - use `return` if you need that.

// ---- CODE ----
function withdrawMoney(balanceAmount, requestedAmount) {
  return new Promise(function (resolve, reject) {
    if (requestedAmount > balanceAmount) {
      reject(new Error("insufficient funds"));
      return;
    }
    resolve(balanceAmount - requestedAmount);
  });
}

withdrawMoney(100, 30).then(function (remainingBalance) {
  console.log("withdrawal ok, left  :", remainingBalance);
});

withdrawMoney(100, 500).catch(function (failureReason) {
  console.log("withdrawal failed    :", failureReason.message);
  console.log("reason is an Error   :", failureReason instanceof Error);
});

// ---- OUTPUT ----
// withdrawal ok, left  : 70
// withdrawal failed    : insufficient funds
// reason is an Error   : true

// ---- ANSWER ----
// reject(reason) marks the promise rejected and delivers the reason to .catch;
// always reject with an Error object so the message survives.
