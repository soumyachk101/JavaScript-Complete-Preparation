/* =============================================================
   13-Async-Promises / 03-promise-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you build your own promise with `new Promise` and hand back a successful value?

// ---- EXPLANATION ----
// `new Promise` takes an executor function that receives resolve and reject.
// Calling resolve(value) fulfils the promise and that value is what .then receives.
// The executor's own return value is thrown away - only resolve matters.
// A frequent trap is forgetting to call resolve at all, which leaves the promise
// pending forever and the .then callback never runs.

// ---- CODE ----
function readSensorValue(sensorName) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(sensorName + " reads 42");
    }, 10);
  });
}

console.log("asking the sensor now");

readSensorValue("pressure").then(function (sensorMessage) {
  console.log("then received      :", sensorMessage);
});

const alreadyDonePromise = new Promise(function (resolve) {
  resolve("resolved right away");
});

alreadyDonePromise.then(function (immediateMessage) {
  console.log("immediate resolve  :", immediateMessage);
});

// ---- OUTPUT ----
// asking the sensor now
// immediate resolve  : resolved right away
// then received      : pressure reads 42

// ---- ANSWER ----
// `new Promise(function (resolve, reject) { ... })` runs your work and calling
// resolve(value) fulfils the promise so .then receives that value.
