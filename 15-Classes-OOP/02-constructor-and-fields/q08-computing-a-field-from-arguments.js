/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you compute a field from the constructor arguments?

// ---- EXPLANATION ----
// The constructor can store derived values as well as raw ones, for example a
// full name built from two parts or a total built from price and quantity.
// The derived field is calculated once, at construction time.
// The trap is that it does not update later -> if the source fields change, the
// stored copy is stale and a getter would have been the better choice.

// ---- CODE ----
class RectangleBox {
  constructor(widthInCm, heightInCm) {
    this.widthInCm = widthInCm;
    this.heightInCm = heightInCm;
    this.areaInSquareCm = widthInCm * heightInCm;
    this.shortLabel = `${widthInCm}x${heightInCm}`;
  }
}

const parcelBox = new RectangleBox(20, 30);
console.log("label:", parcelBox.shortLabel);
console.log("area at construction time:", parcelBox.areaInSquareCm);

parcelBox.widthInCm = 40;
console.log("width changed to:", parcelBox.widthInCm);
console.log("area is now stale:", parcelBox.areaInSquareCm);
console.log("recomputed by hand:", parcelBox.widthInCm * parcelBox.heightInCm);

// ---- OUTPUT ----
// label: 20x30
// area at construction time: 600
// width changed to: 40
// area is now stale: 600
// recomputed by hand: 1200

// ---- ANSWER ----
// A computed field is a snapshot taken in the constructor, so it goes stale when
// the source values change.
