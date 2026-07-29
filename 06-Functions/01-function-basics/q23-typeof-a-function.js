/* =============================================================
   06-Functions / 01-function-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// What does typeof return for a function, and how do you safely check before calling?

// ---- BEKKHA (Bangla) ----
// `typeof someFunction` dey "function", jodio function asole ekta object.
// Callback nite gele call korar age `typeof cb === "function"` check kora bhalo,
// nahole undefined ba string pele TypeError phatbe.
// Mone rakho: `typeof greetUser()` dey return value-r type, function noy.
// Array-er jonno typeof dey "object", tai Array.isArray lage - alada golpo.

// ---- CODE ----
function greetUser(userName) {
  return "Hello " + userName;
}

const arrowGreeting = () => "hi";

console.log("declaration ->", typeof greetUser);
console.log("arrow ->", typeof arrowGreeting);
console.log("call korar por ->", typeof greetUser("Soumya"));
console.log("class-o function ->", typeof class UserModel {});

function runIfCallable(maybeFunction, inputValue) {
  if (typeof maybeFunction !== "function") {
    return "callback deoa hoy ni, skip kora holo";
  }
  return maybeFunction(inputValue);
}

console.log(runIfCallable(greetUser, "Rahul"));
console.log(runIfCallable("ami string", "Rahul"));
console.log(runIfCallable(undefined, "Rahul"));

// ---- OUTPUT ----
// declaration -> function
// arrow -> function
// call korar por -> string
// class-o function -> function
// Hello Rahul
// callback deoa hoy ni, skip kora holo
// callback deoa hoy ni, skip kora holo

// ---- UTTOR (short answer) ----
// typeof function dey "function"; call korar age ei check korle crash bache.
