/* =============================================================
   15-Classes-OOP / 01-class-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a class declaration and a class expression?

// ---- EXPLANATION ----
// A class declaration starts the statement with the keyword `class` and gives the
// class a binding name directly.
// A class expression is written on the right side of an assignment, so the class
// is a value first and the variable name is attached afterwards.
// Both build identical objects; only the way the name is bound differs.
// The trap is assuming an anonymous class expression has no name -> JavaScript
// infers the variable name and stores it in the `name` property.

// ---- CODE ----
class DeclaredStopwatch {
  constructor(label) {
    this.label = label;
  }
}

const AssignedStopwatch = class {
  constructor(label) {
    this.label = label;
  }
};

const declaredInstance = new DeclaredStopwatch("morning run");
const assignedInstance = new AssignedStopwatch("evening run");

console.log("declared class name:", DeclaredStopwatch.name);
console.log("expression class name inferred from the variable:", AssignedStopwatch.name);
console.log("declared instance label:", declaredInstance.label);
console.log("expression instance label:", assignedInstance.label);
console.log("both classes are functions:", typeof DeclaredStopwatch, typeof AssignedStopwatch);

// ---- OUTPUT ----
// declared class name: DeclaredStopwatch
// expression class name inferred from the variable: AssignedStopwatch
// declared instance label: morning run
// expression instance label: evening run
// both classes are functions: function function

// ---- ANSWER ----
// A declaration names the class directly, an expression makes it a value that a
// variable then holds, and both produce the same kind of instances.
