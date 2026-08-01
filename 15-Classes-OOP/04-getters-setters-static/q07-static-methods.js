/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q07
   ============================================================= */

// ---- QUESTION ----
// What is a static method and how is it called?

// ---- EXPLANATION ----
// A static method lives on the class itself, not on instances, so it is
// called as ClassName.method(), never on an object made with new.
// It is useful for behaviour that belongs to the whole concept the class
// represents rather than to any one instance of it.
// The trap is trying to call a static method on an instance -> instances have
// no access to it, only the class does.

// ---- CODE ----
class MathHelper {
  static square(value) {
    return value * value;
  }

  static isEven(value) {
    return value % 2 === 0;
  }
}

console.log("MathHelper.square(5):", MathHelper.square(5));
console.log("MathHelper.isEven(4):", MathHelper.isEven(4));

const helperInstance = new MathHelper();
console.log("static method on the class name:", typeof MathHelper.square);
console.log("static method is not on an instance:", typeof helperInstance.square);

// ---- OUTPUT ----
// MathHelper.square(5): 25
// MathHelper.isEven(4): true
// static method on the class name: function
// static method is not on an instance: undefined

// ---- ANSWER ----
// A static method belongs to the class itself and is called on the class
// name directly, not on any instance.
