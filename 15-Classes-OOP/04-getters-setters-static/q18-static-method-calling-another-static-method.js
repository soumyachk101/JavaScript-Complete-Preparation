/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q18
   ============================================================= */

// ---- QUESTION ----
// How does one static method call another static method on the same class?

// ---- EXPLANATION ----
// Inside a static method, `this` refers to the class itself, not to any
// instance, so `this.otherStaticMethod()` works the same way
// `this.instanceMethod()` does inside a regular method.
// You can also call it by the class name directly (ClassName.method()),
// which reads a little more explicitly at the cost of hardcoding the name.
// The trap is trying to call a static method through an instance from inside
// another static method -> there is no instance in scope there at all.

// ---- CODE ----
class OrderCalculator {
  static taxRate = 0.18;

  static applyTax(amount) {
    return amount + OrderCalculator.calculateTax(amount);
  }

  static calculateTax(amount) {
    return amount * this.taxRate;
  }
}

console.log("tax on 1000:", OrderCalculator.calculateTax(1000));
console.log("total with tax on 1000:", OrderCalculator.applyTax(1000));

// ---- OUTPUT ----
// tax on 1000: 180
// total with tax on 1000: 1180

// ---- ANSWER ----
// Inside a static method, `this` is the class itself, so it can call another
// static method the same way an instance method calls a sibling method.
