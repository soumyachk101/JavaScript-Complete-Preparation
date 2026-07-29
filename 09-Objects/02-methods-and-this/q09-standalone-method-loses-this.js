/* =============================================================
   09-Objects / 02-methods-and-this / Q09
   ============================================================= */

// ---- QUESTION ----
// What breaks when you pull a method out of its object and call it on its own?

// ---- BEKKHA (Bangla) ----
// const fn = obj.method; likhle sudhu function-ta copy hoy, object-er sathe
// sompork chhinno hoye jay. Tarpor fn() call korle dot-er baa dike kichu nei,
// tai this object noy. Result: undefined ba TypeError.
// Callback hisebe method pass korar somoy ei ta shob cheye beshi kamre.

// ---- CODE ----
const temperatureSensor = {
  sensorId: "TS-01",
  readValue() {
    return "sensor " + this.sensorId + " reading nilo";
  },
};

console.log("normal call =", temperatureSensor.readValue());

const detachedReader = temperatureSensor.readValue;
console.log("detached call =", detachedReader());

function runCallbackTwice(callbackFunction) {
  return callbackFunction();
}
console.log("callback hisebe =", runCallbackTwice(temperatureSensor.readValue));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Method alada kore call korle this hariye jay, karon dot-er baa dike object thake na.
