/* =============================================================
   13-Async-Promises / 02-callbacks / Q10
   ============================================================= */

// ---- QUESTION ----
// Why can a function that uses an async callback not simply `return` the
// result to its caller?

// ---- EXPLANATION ----
// The outer function returns long before the callback runs, so at return time
// the value does not exist yet and undefined is handed back.
// Returning from inside the callback only returns to whoever called the
// callback - the timer - and that return value goes nowhere.
// The trap: the fix is not more `return` statements; it is to accept a
// callback (or return a promise) and deliver the value that way.

// ---- CODE ----
function delay(milliseconds, delayCallback) {
  setTimeout(delayCallback, milliseconds);
}

// Broken: tries to return a value produced later.
function readTemperatureBroken() {
  let measuredTemperature;
  delay(10, function measure() {
    measuredTemperature = 21;
  });
  return measuredTemperature;
}

// Working: hands the value to a callback when it exists.
function readTemperatureWithCallback(resultCallback) {
  delay(10, function measure() {
    resultCallback(null, 21);
  });
}

console.log("broken return value ->", String(readTemperatureBroken()));
console.log("is it undefined?    ->", readTemperatureBroken() === undefined);

readTemperatureWithCallback(function handleTemperature(readError, temperatureValue) {
  console.log("callback delivered  ->", temperatureValue);
  console.log("error argument null ->", readError === null);
});

// ---- OUTPUT ----
// broken return value -> undefined
// is it undefined?    -> true
// callback delivered  -> 21
// error argument null -> true

// ---- ANSWER ----
// The function returns before the callback runs, so you get undefined; deliver
// async values through a callback or a promise instead of `return`.
