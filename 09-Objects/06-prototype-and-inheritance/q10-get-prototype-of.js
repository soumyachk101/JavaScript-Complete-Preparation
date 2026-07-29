/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q10
   ============================================================= */

// ---- QUESTION ----
// What does Object.getPrototypeOf return and why prefer it over __proto__?

// ---- EXPLANATION ----
// Object.getPrototypeOf(target) returns the object that target inherits from, or
// null when target sits at the end of the chain.
// It is the standard, non-deprecated way to read the link; __proto__ is a legacy
// accessor kept only for web compatibility and it is absent on null-prototype objects.
// Common trap: getPrototypeOf on an instance gives the prototype OBJECT, not the
// constructor function — read .constructor from it if you want the function.

// ---- CODE ----
class TaskItem {
  constructor(taskTitle) {
    this.taskTitle = taskTitle;
  }
}

const firstTask = new TaskItem("write notes");
const directPrototype = Object.getPrototypeOf(firstTask);

console.log("direct prototype is TaskItem.prototype:", directPrototype === TaskItem.prototype);
console.log("constructor found on the prototype:", directPrototype.constructor.name);
console.log("next link up is Object.prototype:", Object.getPrototypeOf(directPrototype) === Object.prototype);
console.log("end of the chain:", Object.getPrototypeOf(Object.prototype));

const bareObject = Object.create(null);
console.log("bare object prototype:", Object.getPrototypeOf(bareObject));
console.log("bare object __proto__ is undefined:", bareObject.__proto__ === undefined);

// ---- OUTPUT ----
// direct prototype is TaskItem.prototype: true
// constructor found on the prototype: TaskItem
// next link up is Object.prototype: true
// end of the chain: null
// bare object prototype: null
// bare object __proto__ is undefined: true

// ---- ANSWER ----
// Object.getPrototypeOf returns the prototype object (or null) and is the standard
// replacement for the legacy __proto__ accessor.
