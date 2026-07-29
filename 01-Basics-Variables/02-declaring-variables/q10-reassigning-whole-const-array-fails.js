/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q10
   ============================================================= */

// ---- QUESTION ----
// What is the difference between emptying a const array with length = 0 and
// trying to replace it with a brand new [] ?

// ---- BEKKHA (Bangla) ----
// cart.length = 0 -- eta PURONO array-take-i khali kore, reference same thake,
// tai const-e cholbe. cart = [] -- eta NOTUN ekta array-er reference dite chay,
// tai TypeError.
// Practical dik: onno kono jaygay jodi oi array-er reference dhora thake,
// length = 0 tader kachheo khali dekhabe, kintu = [] dile tara purono
// array-tai dekhte thakbe.

// ---- CODE ----
const pendingTasks = ["write code", "test code", "ship code"];
const anotherReferenceToTasks = pendingTasks;

console.log("Start:", pendingTasks);

pendingTasks.length = 0;
console.log("After length = 0:", pendingTasks);
console.log("The other reference also sees it empty:", anotherReferenceToTasks);

try {
  pendingTasks = [];
} catch (thrownError) {
  console.log("Assigning a new array threw:", thrownError.name);
}

// ---- OUTPUT ----
// Start: [ 'write code', 'test code', 'ship code' ]
// After length = 0: []
// The other reference also sees it empty: []
// Assigning a new array threw: TypeError

// ---- UTTOR (short answer) ----
// length = 0 purono array khali kore (chole), = [] notun reference chay
// (TypeError).
