/* =============================================================
   06-Functions / 01-function-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// What value comes back from a function that has no return statement?

// ---- EXPLANATION ----
// If a function has no return, JavaScript automatically returns `undefined`.
// Even writing just `return;` gives the same result - undefined.
// A bug happens when someone runs `.length` or math operations on this undefined,
// because undefined * 2 is NaN, and undefined.length throws a TypeError.

// ---- CODE ----
function saveUserProfile(userName) {
  console.log("saving profile:", userName);
}

function stopEarly(userName) {
  console.log("stopping:", userName);
  return;
}

const saveResult = saveUserProfile("Soumya");
const stopResult = stopEarly("Rahul");

console.log("saveResult ->", saveResult);
console.log("stopResult ->", stopResult);
console.log("math on undefined ->", saveResult * 2);

try {
  console.log(saveResult.length);
} catch (caughtError) {
  console.log("caught ->", caughtError.message);
}

// ---- OUTPUT ----
// saving profile: Soumya
// stopping: Rahul
// saveResult -> undefined
// stopResult -> undefined
// math on undefined -> NaN
// caught -> Cannot read properties of undefined (reading 'length')

// ---- ANSWER ----
// Without a return, a function returns undefined, so calculations on it give NaN or an error.
