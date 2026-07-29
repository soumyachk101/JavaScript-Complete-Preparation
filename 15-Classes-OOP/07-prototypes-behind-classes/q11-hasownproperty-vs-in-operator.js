/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q11
   ============================================================= */

// ---- QUESTION ----
// What is the difference between hasOwnProperty and the `in` operator?

// ---- EXPLANATION ----
// `hasOwnProperty` asks only about the object itself: does IT own this key?
// `in` asks about the whole prototype chain: can this key be reached from here at
// all?
// So a class method answers false for hasOwnProperty on an instance but true for
// `in`, because the method lives on the prototype.
// The trap is using `in` to validate incoming data -> "toString" in anyObject is
// true for almost every object.

// ---- CODE ----
class Passport {
  constructor(holderName) {
    this.holderName = holderName;
  }
  renew() {
    return this.holderName + " renewed";
  }
}

const issuedPassport = new Passport("Soumya");

console.log("owns holderName?", issuedPassport.hasOwnProperty("holderName"));
console.log("holderName in object?", "holderName" in issuedPassport);
console.log("owns renew?", issuedPassport.hasOwnProperty("renew"));
console.log("renew in object?", "renew" in issuedPassport);
console.log("owns toString?", issuedPassport.hasOwnProperty("toString"));
console.log("toString in object?", "toString" in issuedPassport);
console.log("modern equivalent, Object.hasOwn:", Object.hasOwn(issuedPassport, "renew"));

// ---- OUTPUT ----

// ---- ANSWER ----
// hasOwnProperty checks only the object's own keys while `in` searches the entire
// prototype chain.
