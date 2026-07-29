/* =============================================================
   09-Objects / 02-methods-and-this / Q09
   ============================================================= */

// ---- QUESTION ----
// What breaks when you pull a method out of its object and call it on its own?

// ---- EXPLANATION ----
// Writing const fn = obj.method; only copies the function, severing its
// connection to the object. Calling fn() afterwards has nothing to the
// left of a dot, so this is not the object. Result: undefined or a TypeError.
// This bites the most when passing a method as a callback.

// ---- CODE ----
const temperatureSensor = {
  sensorId: "TS-01",
  readValue() {
    return "took a reading from sensor " + this.sensorId;
  },
};

console.log("normal call =", temperatureSensor.readValue());

const detachedReader = temperatureSensor.readValue;
console.log("detached call =", detachedReader());

function runCallbackTwice(callbackFunction) {
  return callbackFunction();
}
console.log("as a callback =", runCallbackTwice(temperatureSensor.readValue));

// ---- OUTPUT ----
// normal call = took a reading from sensor TS-01
// detached call = took a reading from sensor undefined
// as a callback = took a reading from sensor undefined

// ---- ANSWER ----
// Calling a detached method loses this, because there's no object to the left of the dot.
