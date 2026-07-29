/* =============================================================
   13-Async-Promises / 03-promise-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you wrap an old error-first callback function so it returns a promise instead?

// ---- EXPLANATION ----
// You wrap the call in `new Promise` and translate the callback into settle calls:
// if the error argument is truthy call reject(error), otherwise call resolve(result).
// This is called promisifying, and it lets legacy callback APIs join a promise chain.
// The trap is forgetting the error branch - then a failure leaves the promise
// pending forever and the caller simply hangs with no clue why.

// ---- CODE ----
function readRecordWithCallback(recordId, callbackFunction) {
  setTimeout(function () {
    if (recordId <= 0) {
      callbackFunction(new Error("record id must be positive"));
      return;
    }
    callbackFunction(null, { id: recordId, title: "record " + recordId });
  }, 10);
}

function readRecord(recordId) {
  return new Promise(function (resolve, reject) {
    readRecordWithCallback(recordId, function (callbackError, recordObject) {
      if (callbackError) {
        reject(callbackError);
        return;
      }
      resolve(recordObject);
    });
  });
}

readRecord(5)
  .then(function (recordObject) {
    console.log("promisified success :", recordObject.title);
    return readRecord(-1);
  })
  .catch(function (failureReason) {
    console.log("promisified failure :", failureReason.message);
  });

// ---- OUTPUT ----
// promisified success : record 5
// promisified failure : record id must be positive

// ---- ANSWER ----
// Wrap the callback call in `new Promise` and map the error-first callback onto
// reject and resolve, so the old API can be used with .then and .catch.
