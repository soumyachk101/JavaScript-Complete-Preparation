/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q14
   ============================================================= */

// ---- QUESTION ----
// In what order does the JavaScript engine execute the statements in a file, and
// what happens if you use a value before the line that creates it?

// ---- BEKKHA (Bangla) ----
// Engine file-ta upor theke niche ek ek kore chalay. Tai jei value ekhono
// toiri hoy ni, take use korte gele error ba purono value pabe.
// Function declaration alada -- oita hoist hoy, tai age theke-i call kora jay.
// Kintu const/let diye banano value age use korle ReferenceError ase.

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

// ---- UTTOR (short answer) ----
// Code upor theke niche chole; function declaration age theke pawa jay,
// kintu const/let age use korle ReferenceError.
