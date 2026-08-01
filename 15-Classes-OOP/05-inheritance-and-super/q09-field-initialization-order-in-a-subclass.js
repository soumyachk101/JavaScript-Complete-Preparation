/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q09
   ============================================================= */

// ---- QUESTION ----
// In what order do parent fields and subclass fields get set up?

// ---- EXPLANATION ----
// super() runs the entire parent constructor first, including any field
// initializers and assignments it makes.
// Only after super() returns does the subclass's own constructor body (and
// any class-field initializers declared on the subclass) run.
// The trap is reading a subclass field inside the parent constructor -> it
// does not exist yet at that point, since the subclass has not started
// running its own setup.

// ---- CODE ----
class Base {
  constructor() {
    console.log("1: Base constructor running");
    this.baseField = "set by Base";
  }
}

class Derived extends Base {
  derivedField = (() => {
    console.log("3: Derived class-field initializer running");
    return "set by Derived field initializer";
  })();

  constructor() {
    super();
    console.log("2: back in Derived constructor, after super()");
    console.log("   baseField already exists here:", this.baseField);
  }
}

const instance = new Derived();
console.log("4: final baseField:", instance.baseField);
console.log("4: final derivedField:", instance.derivedField);

// ---- OUTPUT ----
// 1: Base constructor running
// 3: Derived class-field initializer running
// 2: back in Derived constructor, after super()
//    baseField already exists here: set by Base
// 4: final baseField: set by Base
// 4: final derivedField: set by Derived field initializer

// ---- ANSWER ----
// The parent constructor fully runs first via super(), then the subclass's
// own field initializers and constructor body run afterward.
