/* =============================================================
   06-Functions / 03-arrow-functions / Q20
   ============================================================= */

// ---- QUESTION ----
// Inside a class, how does an arrow function stored in a class field differ from a normal class method when `this` binding is concerned?

// ---- BEKKHA (Bangla) ----
// Normal class method prototype e thake ar tar `this` depend kore ke call korche.
// Method ke object theke alada kore pathale (event handler, setTimeout) `this` undefined hoye jay --
// class body strict mode e chole, tai TypeError ashe.
// Class field arrow protita instance e toiri hoy ar construction er shomoy oi instance er `this` lock kore ney.
// Common bug: `button.onClick = tracker.showStatus` -- detach hoye bhenge jay.
// Trade-off: field arrow protita instance e alada copy, tai memory beshi lage ar prototype e thake na.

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

// ---- UTTOR (short answer) ----
// Class method prototype e thake ar detach korle `this` haray; class field arrow instance er
// `this` permanently bendhe rakhe, kintu protita instance e alada copy toiri hoy.
