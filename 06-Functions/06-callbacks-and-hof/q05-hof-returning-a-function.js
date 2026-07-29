/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you write a higher-order function that returns another function, and why does the returned function remember the outer variable?

// ---- EXPLANATION ----
// When a function returns another function from inside it, that inner function
// remembers the outer scope's variable - this is called closure.
// So makeGreeter("Good morning") gives a ready-made function that can be used repeatedly.
// Why it's needed: give the configuration once, then just pass data afterward.
// Common bug: writing return makeGreeter("hi")(), or creating one in a loop
// with var causes all closures to hold the same value - using let avoids this problem.

// ---- CODE ----
function makeGreeter(greetingWord) {
  let callCount = 0;
  return function greetPerson(personName) {
    callCount += 1;
    return greetingWord + ", " + personName + " (call #" + callCount + ")";
  };
}

const morningGreeter = makeGreeter("Good morning");
const eveningGreeter = makeGreeter("Good evening");

console.log(morningGreeter("Soumya"));
console.log(morningGreeter("Rahim"));
console.log(eveningGreeter("Karim"));
console.log("two greeters keep separate counts, morning again:", morningGreeter("Anik"));

function makePowerFunction(exponentValue) {
  return (baseNumber) => Math.pow(baseNumber, exponentValue);
}

const squareNumber = makePowerFunction(2);
const cubeNumber = makePowerFunction(3);
console.log("squareNumber(9):", squareNumber(9));
console.log("cubeNumber(3):", cubeNumber(3));

// the returned functions live independently
const greeterList = ["hi", "hey", "yo"].map((word) => makeGreeter(word));
greeterList.forEach((greeterFunction) => console.log(greeterFunction("student")));

// ---- OUTPUT ----
// Good morning, Soumya (call #1)
// Good morning, Rahim (call #2)
// Good evening, Karim (call #1)
// two greeters keep separate counts, morning again: Good morning, Anik (call #3)
// squareNumber(9): 81
// cubeNumber(3): 27
// hi, student (call #1)
// hey, student (call #1)
// yo, student (call #1)

// ---- ANSWER ----
// A function that returns a function remembers the outer variable via closure.
// Configure it once, then run it repeatedly.
