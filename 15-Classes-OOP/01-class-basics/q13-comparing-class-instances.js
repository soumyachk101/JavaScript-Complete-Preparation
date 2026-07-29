/* =============================================================
   15-Classes-OOP / 01-class-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// Why are two instances with exactly the same data still not equal to each other?

// ---- EXPLANATION ----
// Instances are objects, so `===` compares references, not the values inside them.
// Two separate `new` calls always produce two addresses, so the comparison is false.
// Copying the variable, not the object, gives two names for one instance -> then
// `===` is true.
// To compare content you must compare the fields yourself, or serialise both sides.
// The trap is using `===` for a "same data" check and always getting false.

// ---- CODE ----
class GeoPoint {
  constructor(latitudeValue, longitudeValue) {
    this.latitudeValue = latitudeValue;
    this.longitudeValue = longitudeValue;
  }
  hasSameCoordinatesAs(otherPoint) {
    return this.latitudeValue === otherPoint.latitudeValue
      && this.longitudeValue === otherPoint.longitudeValue;
  }
}

const officePoint = new GeoPoint(22.57, 88.36);
const twinPoint = new GeoPoint(22.57, 88.36);
const aliasPoint = officePoint;

console.log("two separate instances with equal data:", officePoint === twinPoint);
console.log("an alias points at the same instance:", officePoint === aliasPoint);
console.log("comparing the fields instead:", officePoint.hasSameCoordinatesAs(twinPoint));
console.log("comparing serialised content:", JSON.stringify(officePoint) === JSON.stringify(twinPoint));

// ---- OUTPUT ----
// two separate instances with equal data: false
// an alias points at the same instance: true
// comparing the fields instead: true
// comparing serialised content: true

// ---- ANSWER ----
// `===` compares object identity, so equal-looking instances are unequal; compare
// their fields explicitly when you mean content equality.
