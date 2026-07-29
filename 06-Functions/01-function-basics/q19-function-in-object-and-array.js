/* =============================================================
   06-Functions / 01-function-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you store functions inside an object or an array and call them?

// ---- EXPLANATION ----
// A function is a value, so it can be a property of an object or an element of an array.
// Stored in an object, it's called with dot or bracket notation: `calculator.add(2, 3)`.
// Stored in an array, it's called by index: `stepList[0]()`.
// This pattern can be used to build a lookup table instead of if-else - much cleaner.
// Bug: if only `calculator.add` is taken out of an object, `this` gets lost (a topic for another file).

// ---- CODE ----
const calculatorActions = {
  add: function (firstNumber, secondNumber) {
    return firstNumber + secondNumber;
  },
  multiply: (firstNumber, secondNumber) => firstNumber * secondNumber,
};

console.log("via dot ->", calculatorActions.add(2, 3));
console.log("via bracket ->", calculatorActions["multiply"](4, 5));

const operationName = "add";
console.log("via dynamic key ->", calculatorActions[operationName](10, 20));

const setupSteps = [
  function loadConfig() {
    return "config loaded";
  },
  function connectDatabase() {
    return "database connected";
  },
];

for (const currentStep of setupSteps) {
  console.log("step ->", currentStep.name, "|", currentStep());
}

// ---- OUTPUT ----
// via dot -> 5
// via bracket -> 20
// via dynamic key -> 30
// step -> loadConfig | config loaded
// step -> connectDatabase | database connected

// ---- ANSWER ----
// A function can be stored as an object's property or an array's element and called normally.
