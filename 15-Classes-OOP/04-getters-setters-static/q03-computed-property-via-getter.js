/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you expose a value that is derived from other fields as if it were
// its own property?

// ---- EXPLANATION ----
// A computed getter never stores its own value -> it calculates the result
// from other fields every time it is read.
// This keeps the class from having two sources of truth that could drift
// apart, since there is nothing to keep in sync.
// The trap is storing the computed value in a field "for speed" -> then every
// place that changes the inputs has to remember to update it too.

// ---- CODE ----
class Rectangle {
  constructor(widthInCm, heightInCm) {
    this.widthInCm = widthInCm;
    this.heightInCm = heightInCm;
  }

  get area() {
    return this.widthInCm * this.heightInCm;
  }

  get perimeter() {
    return 2 * (this.widthInCm + this.heightInCm);
  }
}

const banner = new Rectangle(4, 3);
console.log("area:", banner.area);
console.log("perimeter:", banner.perimeter);

banner.widthInCm = 10;
console.log("area after resizing width:", banner.area);
console.log("perimeter after resizing width:", banner.perimeter);

// ---- OUTPUT ----
// area: 12
// perimeter: 14
// area after resizing width: 30
// perimeter after resizing width: 26

// ---- ANSWER ----
// A computed getter derives its value from other fields on every read, so it
// can never fall out of sync with them.
