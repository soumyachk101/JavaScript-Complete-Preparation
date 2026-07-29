/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you write a higher-order function that returns another function, and why does the returned function remember the outer variable?

// ---- BEKKHA (Bangla) ----
// Jokhon ekta function er bhitor theke onno function return kora hoy, oi inner function
// outer scope er variable mone rakhe - eta ke closure bole.
// Tai makeGreeter("Good morning") ekta ready-made function dey jeta bar bar use kora jay.
// Keno dorkar: configuration ekbar dile pore sudhu data pathalei hoy.
// Common bug: return makeGreeter("hi")() likhe fela, ba var diye loop e banale sob closure
// ek e value dhore - let use korle problem hoy na.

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
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Function return kora function closure e outer variable mone rakhe.
// Ekbar config dao, tarpor bar bar chalao.
