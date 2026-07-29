/* =============================================================
   13-Async-Promises / 02-callbacks / Q01
   ============================================================= */

// ---- QUESTION ----
// What exactly is a callback in JavaScript, and why is passing a function to
// another function possible at all?

// ---- EXPLANATION ----
// Functions in JavaScript are ordinary values: they can be stored in variables,
// put in arrays and handed to other functions as arguments.
// A callback is simply a function value that you give to someone else so that
// they can call it back at the moment they decide is right.
// The receiving function is called a "higher-order function".
// The trap: a callback is not special syntax, it is just a normal value.

// ---- CODE ----
function greetLoudly(personName) {
  return "HELLO " + personName.toUpperCase() + "!";
}

function greetPolitely(personName) {
  return "Good evening, " + personName + ".";
}

// greetEveryone does not know how to greet - it delegates that to a callback.
function greetEveryone(nameList, greetingCallback) {
  for (const currentName of nameList) {
    console.log(greetingCallback(currentName));
  }
}

const guestNames = ["Alice", "Bob"];

console.log("typeof greetLoudly ->", typeof greetLoudly);
console.log("a function is a value ->", greetLoudly instanceof Function);

console.log("--- using greetLoudly as the callback ---");
greetEveryone(guestNames, greetLoudly);

console.log("--- using greetPolitely as the callback ---");
greetEveryone(guestNames, greetPolitely);

// ---- OUTPUT ----
// typeof greetLoudly -> function
// a function is a value -> true
// --- using greetLoudly as the callback ---
// HELLO ALICE!
// HELLO BOB!
// --- using greetPolitely as the callback ---
// Good evening, Alice.
// Good evening, Bob.

// ---- ANSWER ----
// A callback is just a function passed as a value to another function, which
// decides when to invoke it.
