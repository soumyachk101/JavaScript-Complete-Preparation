/* =============================================================
   15-Classes-OOP / 01-class-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// When is a plain object literal enough, and when should you reach for a class?

// ---- EXPLANATION ----
// A single one-off bag of values, such as a config, is clearer as an object literal.
// A class earns its place when you need many objects of the same shape, built the
// same way, sharing the same behaviour.
// Writing a class for one object adds a constructor and a `new` call for no gain.
// The trap is the opposite too: hand-copying the same literal five times invites
// typos that a class would have prevented.

// ---- CODE ----
const applicationConfig = {
  serverPort: 3000,
  environmentName: "development",
};
console.log("one-off literal is enough:", applicationConfig.serverPort, applicationConfig.environmentName);

class SensorReading {
  constructor(sensorId, celsiusValue) {
    this.sensorId = sensorId;
    this.celsiusValue = celsiusValue;
  }
  isTooHot() {
    return this.celsiusValue > 40;
  }
}

const sensorReadings = [
  new SensorReading("kitchen", 38),
  new SensorReading("attic", 47),
  new SensorReading("garage", 41),
];

for (const reading of sensorReadings) {
  console.log("reading", reading.sensorId, "too hot?", reading.isTooHot());
}
console.log("same shape guaranteed for all:", sensorReadings.every((reading) => "celsiusValue" in reading));

// ---- OUTPUT ----
// one-off literal is enough: 3000 development
// reading kitchen too hot? false
// reading attic too hot? true
// reading garage too hot? true
// same shape guaranteed for all: true

// ---- ANSWER ----
// Use a literal for a single unique object and a class when you need many objects
// of the same shape with shared behaviour.
