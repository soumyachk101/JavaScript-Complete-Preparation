/* =============================================================
   06-Functions / 01-function-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// What does the fn.name property show for different kinds of functions?

// ---- BEKKHA (Bangla) ----
// Prottek function-er ekta `name` property thake, ja debugging-e kaje lage.
// Anonymous function variable-e boshale JS variable-er naam infer kore dey.
// Object method-eo key-r naam-i name hoye jay.
// Kintu array-te rakhle ba direct pass korle name khali string hoy.
// Mone rakho: name shudhu label - eta diye function call kora jay na.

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
console.log("array-er bhitor ->", JSON.stringify(functionList[0].name));

// ---- OUTPUT ----
// declaration -> declaredGreeting
// assigned anonymous -> assignedGreeting
// named expression -> innerGreetingName
// arrow -> arrowGreeting
// object method -> loadProfile
// array-er bhitor -> ""

// ---- UTTOR (short answer) ----
// fn.name debug label - variable ba key theke infer hoy, na pele khali string.
