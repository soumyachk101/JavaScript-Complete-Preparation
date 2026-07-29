/* =============================================================
   06-Functions / 01-function-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// What does typeof return for a function, and how do you safely check before calling?

// ---- EXPLANATION ----
// `typeof someFunction` gives "function", even though a function is actually an object.
// Before calling a received callback, it's good to check `typeof cb === "function"`,
// otherwise getting undefined or a string would throw a TypeError.
// Remember: `typeof greetUser()` gives the type of the return value, not the function.
// For arrays, typeof gives "object", so Array.isArray is needed - a different story.

// ---- CODE ----
function greetUser(userName) {
  return "Hello " + userName;
}

const arrowGreeting = () => "hi";

console.log("declaration ->", typeof greetUser);
console.log("arrow ->", typeof arrowGreeting);
console.log("after calling ->", typeof greetUser("Soumya"));
console.log("class is also a function ->", typeof class UserModel {});

function runIfCallable(maybeFunction, inputValue) {
  if (typeof maybeFunction !== "function") {
    return "no callback given, skipping";
  }
  return maybeFunction(inputValue);
}

console.log(runIfCallable(greetUser, "Rahul"));
console.log(runIfCallable("I am a string", "Rahul"));
console.log(runIfCallable(undefined, "Rahul"));

// ---- OUTPUT ----
// declaration -> function
// arrow -> function
// after calling -> string
// class is also a function -> function
// Hello Rahul
// no callback given, skipping
// no callback given, skipping

// ---- ANSWER ----
// typeof a function gives "function"; checking this before calling prevents crashes.
