/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q08
   ============================================================= */

// ---- QUESTION ----
// How does the instanceof operator decide its answer?

// ---- EXPLANATION ----
// `value instanceof Fn` walks the prototype chain of value and returns true if
// Fn.prototype appears anywhere along that chain.
// It therefore tests chain membership, not who literally constructed the object.
// Common trap: reassigning Fn.prototype after instances exist breaks instanceof for
// the older instances, because their chain still points at the previous object.

// ---- CODE ----
function AnimalBase(animalName) {
  this.animalName = animalName;
}
function DogType(animalName) {
  AnimalBase.call(this, animalName);
}
DogType.prototype = Object.create(AnimalBase.prototype);
DogType.prototype.constructor = DogType;

const firstDog = new DogType("bruno");

console.log("firstDog instanceof DogType:", firstDog instanceof DogType);
console.log("firstDog instanceof AnimalBase:", firstDog instanceof AnimalBase);
console.log("firstDog instanceof Object:", firstDog instanceof Object);
console.log("plain object instanceof DogType:", {} instanceof DogType);

DogType.prototype = { constructor: DogType };
const secondDog = new DogType("kiwi");
console.log("old instance after prototype swap:", firstDog instanceof DogType);
console.log("new instance after prototype swap:", secondDog instanceof DogType);

// ---- OUTPUT ----
// firstDog instanceof DogType: true
// firstDog instanceof AnimalBase: true
// firstDog instanceof Object: true
// plain object instanceof DogType: false
// old instance after prototype swap: false
// new instance after prototype swap: true

// ---- ANSWER ----
// instanceof returns true when the constructor's .prototype object is found
// somewhere in the value's prototype chain.
