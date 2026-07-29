/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q14
   ============================================================= */

// ---- QUESTION ----
// What do `extends` and `super` do to the prototype chain?

// ---- EXPLANATION ----
// `extends` sets two links at once: Child.prototype inherits from Parent.prototype
// so instances share the parent methods, and Child itself inherits from Parent so
// static members are shared too.
// `super(...)` inside a child constructor runs the parent constructor on the same
// instance, and super.method() calls the parent version of a method.
// Common trap: touching `this` before calling super() in a derived constructor
// throws a ReferenceError, because the instance does not exist yet.

// ---- CODE ----
class EmployeeBase {
  constructor(employeeName) {
    this.employeeName = employeeName;
  }
  describe() {
    return this.employeeName + " is an employee";
  }
  static category() {
    return "people";
  }
}

class ManagerRole extends EmployeeBase {
  constructor(employeeName, teamSize) {
    super(employeeName);
    this.teamSize = teamSize;
  }
  describe() {
    return super.describe() + " managing " + this.teamSize + " people";
  }
}

const seniorManager = new ManagerRole("aditi", 6);
console.log("child describe:", seniorManager.describe());
console.log("prototype chain link:", Object.getPrototypeOf(ManagerRole.prototype) === EmployeeBase.prototype);
console.log("static link:", Object.getPrototypeOf(ManagerRole) === EmployeeBase);
console.log("inherited static call:", ManagerRole.category());
console.log("instanceof parent:", seniorManager instanceof EmployeeBase);

class BrokenRole extends EmployeeBase {
  constructor(employeeName) {
    try {
      this.employeeName = employeeName;
    } catch (superError) {
      console.log("caught using this before super:", superError.message);
    }
    super(employeeName);
  }
}
new BrokenRole("dev");

// ---- OUTPUT ----
// child describe: aditi is an employee managing 6 people
// prototype chain link: true
// static link: true
// inherited static call: people
// instanceof parent: true
// caught using this before super: Must call super constructor in derived class before accessing 'this' or returning from derived constructor

// ---- ANSWER ----
// `extends` links Child.prototype to Parent.prototype (and Child to Parent for
// statics), while `super` runs the parent constructor or parent method.
