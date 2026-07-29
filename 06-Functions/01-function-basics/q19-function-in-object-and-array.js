/* =============================================================
   06-Functions / 01-function-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you store functions inside an object or an array and call them?

// ---- BEKKHA (Bangla) ----
// Function ekta value, tai object-er property ba array-er element hote pare.
// Object-e rakhle dot ba bracket diye call: `calculator.add(2, 3)`.
// Array-e rakhle index diye call: `stepList[0]()`.
// Ei pattern diye if-else-er bodole ekta lookup table banano jay - onek porishkar.
// Bug: object theke shudhu `calculator.add` nile `this` hariye jay (porer file-e).

// ---- CODE ----
const calculatorActions = {
  add: function (firstNumber, secondNumber) {
    return firstNumber + secondNumber;
  },
  multiply: (firstNumber, secondNumber) => firstNumber * secondNumber,
};

console.log("dot diye ->", calculatorActions.add(2, 3));
console.log("bracket diye ->", calculatorActions["multiply"](4, 5));

const operationName = "add";
console.log("dynamic key diye ->", calculatorActions[operationName](10, 20));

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
// dot diye -> 5
// bracket diye -> 20
// dynamic key diye -> 30
// step -> loadConfig | config loaded
// step -> connectDatabase | database connected

// ---- UTTOR (short answer) ----
// Function object-er property ba array-er element hisebe rakha jay ar normal call kora jay.
