/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q23
   ============================================================= */

// ---- QUESTION ----
// Which properties does spread actually copy - and which does it silently drop?

// ---- EXPLANATION ----
// Spread copies only OWN ENUMERABLE properties. Anything inherited from the
// prototype chain is skipped, so a spread copy of an instance loses its methods.
// Getters are invoked during the copy and their result is stored as a plain
// value, so the copy stops recomputing.
// Common trap: non-enumerable properties disappear too, which quietly breaks
// objects that rely on hidden or computed fields.

// ---- CODE ----
const baseVehicle = { wheelCount: 4 };
const carObject = Object.create(baseVehicle);
carObject.brandName = "Tata";

console.log("carObject sees inherited wheelCount:", carObject.wheelCount);
const carCopy = { ...carObject };
console.log("copy keys:", Object.keys(carCopy));
console.log("copy lost wheelCount:", carCopy.wheelCount);

// A getter is evaluated once and frozen into a plain value.
const priceHolder = {
  basePrice: 100,
  get totalPrice() {
    return this.basePrice + 20;
  },
};
console.log("original totalPrice:", priceHolder.totalPrice);

const flatPrice = { ...priceHolder };
flatPrice.basePrice = 500;
console.log("copy totalPrice after change:", flatPrice.totalPrice);
priceHolder.basePrice = 500;
console.log("original totalPrice after change:", priceHolder.totalPrice);

// Non-enumerable properties are skipped.
const auditRecord = { visibleField: "yes" };
Object.defineProperty(auditRecord, "hiddenField", { value: "no", enumerable: false });
console.log("hidden readable on source:", auditRecord.hiddenField);
console.log("hidden on copy:", { ...auditRecord }.hiddenField);

// ---- OUTPUT ----
// carObject sees inherited wheelCount: 4
// copy keys: [ 'brandName' ]
// copy lost wheelCount: undefined
// original totalPrice: 120
// copy totalPrice after change: 120
// original totalPrice after change: 520
// hidden readable on source: no
// hidden on copy: undefined

// ---- ANSWER ----
// Only own enumerable properties are copied; inherited members and
// non-enumerable keys are dropped, and getters are flattened into static values.
