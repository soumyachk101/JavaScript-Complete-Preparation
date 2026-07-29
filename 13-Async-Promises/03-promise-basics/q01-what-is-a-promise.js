/* =============================================================
   13-Async-Promises / 03-promise-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a promise in JavaScript, and what does it hold right after you create it?

// ---- EXPLANATION ----
// A promise is an object that stands for a value that is not ready yet.
// You get the object immediately, but the value arrives later through .then.
// The common trap is expecting the promise itself to BE the value - it is only
// a container, so printing it gives you a promise object, not the result.
// You must register a callback to read the value once the work finishes.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

const temperatureReading = new Promise(function (resolve) {
  delay(10).then(function () {
    resolve(21.5);
  });
});

console.log("typeof temperatureReading :", typeof temperatureReading);
console.log("is a Promise instance     :", temperatureReading instanceof Promise);
console.log("printed synchronously     :", String(temperatureReading));

temperatureReading.then(function (celsiusValue) {
  console.log("value delivered later     :", celsiusValue);
});

console.log("synchronous code finished");

// ---- OUTPUT ----
// typeof temperatureReading : object
// is a Promise instance     : true
// printed synchronously     : [object Promise]
// synchronous code finished
// value delivered later     : 21.5

// ---- ANSWER ----
// A promise is a placeholder object for a future value; right after creation it
// holds no result, so you read the value through .then instead of directly.
