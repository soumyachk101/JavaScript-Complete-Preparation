/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q03
   ============================================================= */

// ---- QUESTION ----
// What does Object.create(someObject) actually do?

// ---- EXPLANATION ----
// Object.create makes a brand new EMPTY object whose hidden prototype link points
// at the object you passed in.
// The new object owns nothing, but it can read every property of its prototype.
// Writing to the new object never touches the prototype -> the write creates an
// own property that shadows the inherited one.
// The trap is thinking Object.create copies the properties. It only links.

// ---- CODE ----
const vehicleBehaviour = {
  wheels: 4,
  describe() {
    return "a vehicle with " + this.wheels + " wheels";
  },
};

const motorbike = Object.create(vehicleBehaviour);

console.log("own keys right after create:", Object.keys(motorbike));
console.log("inherited describe:", motorbike.describe());

motorbike.wheels = 2;
console.log("after writing wheels on the child:", motorbike.describe());
console.log("prototype still says:", vehicleBehaviour.wheels);
console.log("child owns wheels now?", motorbike.hasOwnProperty("wheels"));

// ---- OUTPUT ----

// ---- ANSWER ----
// Object.create returns an empty object linked to the given prototype, so it reads
// through to it but writes stay on the child.
