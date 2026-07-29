/* =============================================================
   06-Functions / 03-arrow-functions / Q20
   ============================================================= */

// ---- QUESTION ----
// Inside a class, how does an arrow function stored in a class field differ from a normal class method when `this` binding is concerned?

// ---- EXPLANATION ----
// A normal class method lives on the prototype and its `this` depends on who calls it.
// If the method is detached from the object (event handler, setTimeout), `this`
// becomes undefined -- class bodies run in strict mode, so a TypeError appears.
// A class field arrow is created per instance and locks onto that instance's
// `this` at construction time.
// Common bug: `button.onClick = tracker.showStatus` -- it breaks once detached.
// Trade-off: a field arrow is a separate copy per instance, so it uses more memory and isn't on the prototype.

// ---- CODE ----
class OrderTracker {
  constructor(orderId) {
    this.orderId = orderId;
  }
  showWithMethod() {
    console.log("method sees orderId:", this.orderId);
  }
  showWithField = () => {
    console.log("field arrow sees orderId:", this.orderId);
  };
}

const trackerOne = new OrderTracker("ORD-77");
trackerOne.showWithMethod();
trackerOne.showWithField();

const detachedMethod = trackerOne.showWithMethod;
const detachedField = trackerOne.showWithField;

try {
  detachedMethod();
} catch (err) {
  console.log("detached method error:", err.message);
}
detachedField();

console.log("method lives on prototype:", "showWithMethod" in OrderTracker.prototype);
console.log("field lives on instance:", Object.prototype.hasOwnProperty.call(trackerOne, "showWithField"));

// ---- OUTPUT ----
// method sees orderId: ORD-77
// field arrow sees orderId: ORD-77
// detached method error: Cannot read properties of undefined (reading 'orderId')
// field arrow sees orderId: ORD-77
// method lives on prototype: true
// field lives on instance: true

// ---- ANSWER ----
// A class method lives on the prototype and loses `this` when detached; a
// class field arrow permanently locks the instance's `this`, but creates a separate copy per instance.
