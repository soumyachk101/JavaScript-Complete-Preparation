/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q24
   ============================================================= */

// ---- QUESTION ----
// Recap: how can extends, super(), method overriding, and instanceof all show
// up together in one small hierarchy?

// ---- EXPLANATION ----
// Employee is the base; Manager extends it and calls super() before adding
// its own field; Manager overrides describe() but reuses the parent's version
// through super.describe().
// A static factory on Employee uses `new this(...)` so it builds whichever
// class it was actually called through, and instanceof confirms the full
// chain at the end.
// Reading this top to bottom is the recap -> each piece here was its own
// earlier lesson in this folder.

// ---- CODE ----
class Employee {
  constructor(name) {
    this.name = name;
  }

  describe() {
    return `${this.name}, an employee`;
  }

  static createUnnamed() {
    return new this("Unnamed");
  }
}

class Manager extends Employee {
  constructor(name, teamSize) {
    super(name);
    this.teamSize = teamSize;
  }

  describe() {
    return `${super.describe()}, managing a team of ${this.teamSize}`;
  }
}

const regularEmployee = new Employee("Asha");
const manager = new Manager("Ravi", 5);

console.log(regularEmployee.describe());
console.log(manager.describe());

const unnamedManager = Manager.createUnnamed();
console.log("static factory built through the subclass:", unnamedManager.describe());
console.log("instanceof chain:", unnamedManager instanceof Manager, unnamedManager instanceof Employee);

// ---- OUTPUT ----
// Asha, an employee
// Ravi, an employee, managing a team of 5
// static factory built through the subclass: Unnamed, an employee, managing a team of undefined
// instanceof chain: true true

// ---- ANSWER ----
// extends, super(), an overridden method that still calls the parent
// version, and a subclass-aware static factory can all cooperate on one
// small hierarchy.
