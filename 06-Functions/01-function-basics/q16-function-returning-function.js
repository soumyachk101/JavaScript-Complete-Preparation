/* =============================================================
   06-Functions / 01-function-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// What happens when a function returns another function, and how do you call it?

// ---- BEKKHA (Bangla) ----
// Function ekta value, tai return-o kora jay. Eke bole higher-order function.
// Bahirer function ekta "factory" - setting niye notun function banay.
// Call korte hobe duibar: `makeMultiplier(3)(10)` - prothom bracket factory-r,
// dwitiyo bracket bhitorer function-er.
// Bug: ekbar bracket dile function object-i pawa jay, number noy.

// ---- CODE ----
function makeMultiplier(multiplierValue) {
  return function (inputNumber) {
    return inputNumber * multiplierValue;
  };
}

const tripleNumber = makeMultiplier(3);
console.log("triple 10 ->", tripleNumber(10));
console.log("ek line-e ->", makeMultiplier(5)(10));
console.log("ekbar bracket ->", typeof makeMultiplier(3));

function makeGreeter(greetingWord) {
  return (userName) => greetingWord + ", " + userName;
}

const greetInBangla = makeGreeter("Nomoshkar");
console.log(greetInBangla("Soumya"));

// ---- OUTPUT ----
// triple 10 -> 30
// ek line-e -> 50
// ekbar bracket -> function
// Nomoshkar, Soumya

// ---- UTTOR (short answer) ----
// Function return korle duibar bracket lagbe - ekta factory-r, ekta result-er.
