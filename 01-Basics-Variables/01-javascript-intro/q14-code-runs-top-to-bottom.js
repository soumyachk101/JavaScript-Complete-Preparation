/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q14
   ============================================================= */

// ---- QUESTION ----
// In what order does the JavaScript engine execute the statements in a file, and
// what happens if you use a value before the line that creates it?

// ---- EXPLANATION ----
// The engine runs the statements in a file from top to bottom, one by one.
// So trying to use a value that isn't created yet gives an error or a
// stale value. Function declarations are different -- they get hoisted,
// so they can be called even before their line. But using a const/let
// value before it's created causes a ReferenceError.

// ---- CODE ----
console.log("step 1: file started");

console.log("step 2: calling a function declared later ->", buildGreeting("Soumya"));

try {
  console.log(welcomeMessage);
} catch (thrownError) {
  console.log("step 3: using welcomeMessage too early threw", thrownError.name);
}

const welcomeMessage = "Welcome back!";
console.log("step 4: now welcomeMessage is", welcomeMessage);

function buildGreeting(personName) {
  return "Hello, " + personName;
}

console.log("step 5: file finished");

// ---- OUTPUT ----
// step 1: file started
// step 2: calling a function declared later -> Hello, Soumya
// step 3: using welcomeMessage too early threw ReferenceError
// step 4: now welcomeMessage is Welcome back!
// step 5: file finished

// ---- ANSWER ----
// Code runs from top to bottom; function declarations can be used earlier,
// but using const/let before their line causes a ReferenceError.
