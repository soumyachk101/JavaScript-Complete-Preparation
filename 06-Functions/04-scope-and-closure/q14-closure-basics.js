/* =============================================================
   06-Functions / 04-scope-and-closure / Q14
   ============================================================= */

// ---- QUESTION ----
// What is a closure, and how does a returned inner function still remember the outer function's variables after that outer function has finished?

// ---- BEKKHA (Bangla) ----
// Closure mane ekta function ar tar lexical environment ekhane ek sathe bache thake.
// Outer function return kore gele o, jodi tar bhitorer function kono outer variable use kore,
// tahole oi variable memory theke muche jay na - inner function ta ke dhore rakhe.
// Tai createGreeter ses hoye jawar poreo greet() userName janey.
// Common bug: bhaba je outer function ses manei sob value gone -> tai closure er behaviour ke "magic" mone hoy.

// ---- CODE ----
function createGreeter(userName) {
  const greetingPrefix = "Hello";
  console.log("createGreeter finished for ->", userName);

  return function greet() {
    return greetingPrefix + ", " + userName + "!";
  };
}

const greetSoumya = createGreeter("Soumya");
const greetRahul = createGreeter("Rahul");

console.log("greetSoumya() ->", greetSoumya());
console.log("greetRahul() ->", greetRahul());
console.log("greetSoumya() again ->", greetSoumya());

function makeMultiplier(multiplierValue) {
  return function multiply(inputNumber) {
    return inputNumber * multiplierValue;
  };
}

const doubleNumber = makeMultiplier(2);
const tripleNumber = makeMultiplier(3);
console.log("doubleNumber(10) ->", doubleNumber(10));
console.log("tripleNumber(10) ->", tripleNumber(10));

// ---- OUTPUT ----
// createGreeter finished for -> Soumya
// createGreeter finished for -> Rahul
// greetSoumya() -> Hello, Soumya!
// greetRahul() -> Hello, Rahul!
// greetSoumya() again -> Hello, Soumya!
// doubleNumber(10) -> 20
// tripleNumber(10) -> 30

// ---- UTTOR (short answer) ----
// Closure mane inner function outer function er variable dhore rakhe, outer ses hoye gele o.
// Tai protita call alada remembered value niye kaj kore.
