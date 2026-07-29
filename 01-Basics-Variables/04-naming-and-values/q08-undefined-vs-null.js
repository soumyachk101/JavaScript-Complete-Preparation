/* =============================================================
   01-Basics-Variables / 04-naming-and-values / Q08
   ============================================================= */

// ---- QUESTION ----
// What is the difference between undefined and null?

// ---- EXPLANATION ----
// undefined means "no value was ever set" and JavaScript assigns it for you:
// a declared-but-unassigned variable, a missing function argument, a missing
// object property.
// null means "deliberately empty" and only a developer sets it. Use null when
// you want to say "there is intentionally nothing here".

// ---- CODE ----
let notAssignedYet;
console.log("declared but unassigned:", notAssignedYet);

function noReturnValue() {}
console.log("function with no return:", noReturnValue());

const userProfile = { name: "Soumya" };
console.log("missing property:", userProfile.email);

let selectedItem = null;                 // set on purpose
console.log("deliberately empty:", selectedItem);

console.log("typeof undefined:", typeof undefined);
console.log("typeof null:", typeof null, "(a famous old bug)");
console.log("null == undefined:", null == undefined);
console.log("null === undefined:", null === undefined);

// ---- OUTPUT ----
// declared but unassigned: undefined
// function with no return: undefined
// missing property: undefined
// deliberately empty: null
// typeof undefined: undefined
// typeof null: object (a famous old bug)
// null == undefined: true
// null === undefined: false

// ---- ANSWER ----
// undefined is JavaScript saying "nothing was set"; null is you saying
// "intentionally empty".
