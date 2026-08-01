/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q02
   ============================================================= */

// ---- QUESTION ----
// Why must super() be called before using `this` in a subclass constructor?

// ---- EXPLANATION ----
// In a subclass, `this` does not exist yet when the constructor starts ->
// super() is what actually creates it, by running the parent constructor
// first.
// That means any field assignment or method call on `this` has to come after
// super() has run, or there is nothing for `this` to refer to.
// The trap is putting setup logic before super() "because it seems like
// preparation" -> JavaScript enforces the order, it is not just a style
// preference.

// ---- CODE ----
class Vehicle {
  constructor(topSpeed) {
    this.topSpeed = topSpeed;
  }
}

class Car extends Vehicle {
  constructor(topSpeed, brand) {
    super(topSpeed);
    this.brand = brand;
  }
}

const sedan = new Car(180, "Toyota");
console.log("topSpeed set by the parent constructor:", sedan.topSpeed);
console.log("brand set after super():", sedan.brand);

// ---- OUTPUT ----
// topSpeed set by the parent constructor: 180
// brand set after super(): Toyota

// ---- ANSWER ----
// super() must run first because it is what creates `this` in a subclass;
// nothing on `this` can be touched before that.
