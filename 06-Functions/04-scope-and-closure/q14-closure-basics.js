/* =============================================================
   06-Functions / 04-scope-and-closure / Q14
   ============================================================= */

// ---- QUESTION ----
// What is a closure, and how does a returned inner function still remember the outer function's variables after that outer function has finished?

// ---- EXPLANATION ----
// A closure means a function and its lexical environment stay alive together.
// Even after the outer function returns, if its inner function uses any outer
// variable, that variable is not erased from memory - the inner function holds onto it.
// So even after createGreeter finishes, greet() still knows userName.
// Common bug: assuming that once the outer function ends, all its values are
// gone -> this makes closure behavior seem like "magic".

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

// ---- ANSWER ----
// A closure means an inner function holds onto the outer function's variables, even after the outer one ends.
// So each call works with its own remembered value.
