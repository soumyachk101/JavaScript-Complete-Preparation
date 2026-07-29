/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q06
   ============================================================= */

// ---- QUESTION ----
// In what order do class body fields and the constructor body run?

// ---- EXPLANATION ----
// All instance fields declared in the class body are evaluated first, from top to
// bottom, and only then does the constructor body run.
// That means the constructor can read and overwrite anything a field set up.
// The trap is expecting a field to see a value the constructor assigns -> at field
// time that value does not exist yet.

// ---- CODE ----
class SetupOrderDemo {
  firstField = logStep("field 1 initialised");
  secondField = logStep("field 2 initialised");
  labelFromField = "set by the field";

  constructor() {
    console.log("constructor body starts");
    console.log("label seen inside the constructor:", this.labelFromField);
    this.labelFromField = "overwritten by the constructor";
    console.log("constructor body ends");
  }
}

function logStep(message) {
  console.log(message);
  return message;
}

const orderDemo = new SetupOrderDemo();
console.log("final label:", orderDemo.labelFromField);

// ---- OUTPUT ----
// field 1 initialised
// field 2 initialised
// constructor body starts
// label seen inside the constructor: set by the field
// constructor body ends
// final label: overwritten by the constructor

// ---- ANSWER ----
// Fields run top to bottom before the constructor body, so the constructor always
// gets the last word.
