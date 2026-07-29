/* =============================================================
   15-Classes-OOP / 01-class-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// What happens if a constructor contains an explicit `return` statement?

// ---- EXPLANATION ----
// Returning a primitive from a constructor is ignored: `new` still hands back the
// object it built.
// Returning an object replaces the instance entirely, so `new` gives you that other
// object instead.
// The replacement is not linked to the class, so `instanceof` becomes false and the
// class methods are gone.
// The trap is a stray `return someObject` that silently breaks every method call
// on the result.

// ---- CODE ----
class PrimitiveReturner {
  constructor(labelText) {
    this.labelText = labelText;
    return "this string is ignored";
  }
}

class ObjectReturner {
  constructor(labelText) {
    this.labelText = labelText;
    return { labelText: "replacement object", replaced: true };
  }
  describe() {
    return "method from the class";
  }
}

const primitiveResult = new PrimitiveReturner("kept");
console.log("primitive return ignored, label is:", primitiveResult.labelText);
console.log("still a real instance:", primitiveResult instanceof PrimitiveReturner);

const objectResult = new ObjectReturner("thrown away");
console.log("object return replaced the instance:", objectResult.labelText);
console.log("the replacement flag:", objectResult.replaced);
console.log("no longer an instance:", objectResult instanceof ObjectReturner);
console.log("class methods are missing:", typeof objectResult.describe);

// ---- OUTPUT ----
// primitive return ignored, label is: kept
// still a real instance: true
// object return replaced the instance: replacement object
// the replacement flag: true
// no longer an instance: false
// class methods are missing: undefined

// ---- ANSWER ----
// A constructor's primitive return is ignored, but returning an object replaces the
// instance and loses the class link and its methods.
