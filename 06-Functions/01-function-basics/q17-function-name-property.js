/* =============================================================
   06-Functions / 01-function-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// What does the fn.name property show for different kinds of functions?

// ---- EXPLANATION ----
// Every function has a `name` property, which is useful for debugging.
// When an anonymous function is assigned to a variable, JS infers the variable's name for it.
// For an object method, the key's name also becomes the name.
// But inside an array, or when passed directly, the name is an empty string.
// Remember: name is just a label - you cannot call a function using it.

// ---- CODE ----
function declaredGreeting() {}
const assignedGreeting = function () {};
const namedGreeting = function innerGreetingName() {};
const arrowGreeting = () => {};

const userService = {
  loadProfile: function () {},
};

const functionList = [function () {}];

console.log("declaration ->", declaredGreeting.name);
console.log("assigned anonymous ->", assignedGreeting.name);
console.log("named expression ->", namedGreeting.name);
console.log("arrow ->", arrowGreeting.name);
console.log("object method ->", userService.loadProfile.name);
console.log("inside array ->", JSON.stringify(functionList[0].name));

// ---- OUTPUT ----
// declaration -> declaredGreeting
// assigned anonymous -> assignedGreeting
// named expression -> innerGreetingName
// arrow -> arrowGreeting
// object method -> loadProfile
// inside array -> ""

// ---- ANSWER ----
// fn.name is a debug label - inferred from a variable or key name, otherwise it's an empty string.
