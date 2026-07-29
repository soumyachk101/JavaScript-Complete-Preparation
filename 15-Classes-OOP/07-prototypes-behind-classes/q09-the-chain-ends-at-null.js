/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q09
   ============================================================= */

// ---- QUESTION ----
// Where does the prototype chain finally end?

// ---- EXPLANATION ----
// It ends at `null`. The last real object in almost every chain is
// `Object.prototype`, and its prototype is null.
// So a class instance normally has a chain of three links: the instance, the class
// prototype, Object.prototype, then null.
// That final object is where `toString`, `hasOwnProperty` and `valueOf` come from.
// The trap is expecting a loop or an error at the top -> the walk just stops.

// ---- CODE ----
class Envelope {
  constructor(address) {
    this.address = address;
  }
  stamp() {
    return "stamped for " + this.address;
  }
}

const postedEnvelope = new Envelope("Kolkata");

function describeChain(startObject) {
  const stepNames = [];
  let currentObject = Object.getPrototypeOf(startObject);
  while (currentObject !== null) {
    stepNames.push(currentObject.constructor.name + ".prototype");
    currentObject = Object.getPrototypeOf(currentObject);
  }
  stepNames.push("null");
  return stepNames.join(" -> ");
}

console.log("chain above the instance:", describeChain(postedEnvelope));
console.log("top object is Object.prototype?", Object.getPrototypeOf(Envelope.prototype) === Object.prototype);
console.log("prototype of Object.prototype:", Object.getPrototypeOf(Object.prototype));
console.log("toString comes from the top:", Object.prototype.hasOwnProperty("toString"));

// ---- OUTPUT ----

// ---- ANSWER ----
// Every chain terminates at null, with Object.prototype as the usual last real link
// that supplies the built-in helpers.
