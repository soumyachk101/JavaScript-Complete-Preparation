/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q11
   ============================================================= */

// ---- QUESTION ----
// How does an arrow function class field keep `this` correct?

// ---- EXPLANATION ----
// An arrow function has no `this` of its own, it captures the one in scope where it
// was created, and a class field is created during construction with `this` set to
// the instance.
// The result is a per-instance function that can never lose its receiver.
// The trap is that it is a field, not a prototype method, so it is copied into
// every instance and cannot be reached through the prototype.

// ---- CODE ----
class ClickCounter {
  clickCount = 0;

  registerClick = () => {
    this.clickCount = this.clickCount + 1;
    return this.clickCount;
  };

  registerClickAsMethod() {
    this.clickCount = this.clickCount + 1;
    return this.clickCount;
  }
}

const counter = new ClickCounter();
const detachedArrow = counter.registerClick;
console.log("detached arrow field still works:", detachedArrow());
console.log("and again:", detachedArrow());

const detachedMethod = counter.registerClickAsMethod;
try {
  detachedMethod();
} catch (lostThisError) {
  console.log("detached prototype method still fails:", lostThisError.constructor.name);
}

console.log("arrow field is an own property:", counter.hasOwnProperty("registerClick"));
console.log("method is not an own property:", counter.hasOwnProperty("registerClickAsMethod"));

// ---- OUTPUT ----
// detached arrow field still works: 1
// and again: 2
// detached prototype method still fails: TypeError
// arrow field is an own property: true
// method is not an own property: false

// ---- ANSWER ----
// An arrow class field captures the instance as `this` at construction time, so it
// stays correct even when detached.
