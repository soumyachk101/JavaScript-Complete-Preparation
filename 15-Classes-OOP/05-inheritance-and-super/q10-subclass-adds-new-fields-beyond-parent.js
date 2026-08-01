/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q10
   ============================================================= */

// ---- QUESTION ----
// How does a subclass accept its own extra data on top of what the parent
// needs?

// ---- EXPLANATION ----
// The subclass constructor takes all the arguments it needs (both the
// parent's and its own), forwards the parent's share to super(), and then
// assigns the rest to its own fields.
// This keeps the parent constructor unaware of anything subclass-specific,
// while the subclass still ends up with everything it needs on `this`.
// The trap is forwarding every argument to super() regardless -> the parent
// constructor only expects the parameters it actually declared.

// ---- CODE ----
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
}

class Manager extends Employee {
  constructor(name, salary, teamSize) {
    super(name, salary);
    this.teamSize = teamSize;
  }

  describe() {
    return `${this.name} manages a team of ${this.teamSize}, earns ${this.salary}`;
  }
}

const manager = new Manager("Priya", 90000, 6);
console.log("inherited fields:", manager.name, manager.salary);
console.log("subclass-only field:", manager.teamSize);
console.log(manager.describe());

// ---- OUTPUT ----
// inherited fields: Priya 90000
// subclass-only field: 6
// Priya manages a team of 6, earns 90000

// ---- ANSWER ----
// A subclass constructor forwards the parent's share of the arguments to
// super() and stores its own extra arguments as additional fields.
