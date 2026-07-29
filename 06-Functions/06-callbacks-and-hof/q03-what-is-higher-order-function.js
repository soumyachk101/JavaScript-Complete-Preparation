/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q03
   ============================================================= */

// ---- QUESTION ----
// What exactly makes a function a higher-order function, and can you show both kinds in one file?

// ---- BEKKHA (Bangla) ----
// Higher-order function (HOF) mane: je function ba (1) onno function ke argument hisebe ney,
// ba (2) notun function return kore - ba duitai kore.
// Eta possible karon JS e function first-class citizen - variable e rakha jay, pathano jay, return kora jay.
// Keno dorkar: repeat hoye jaoa logic ke ek jaygay rekhe, alada alada behaviour callback diye deoa jay.
// Common bug: return korar somoy return makeCounter() likhe fela - tokhon function na, tar result pao.

// ---- CODE ----
// kind 1: takes a function as an argument
function applyToNumber(numberValue, transformCallback) {
  return transformCallback(numberValue);
}

// kind 2: returns a new function
function makeMultiplier(multiplierValue) {
  return function multiplyBy(inputNumber) {
    return inputNumber * multiplierValue;
  };
}

const doubleNumber = makeMultiplier(2);
const tripleNumber = makeMultiplier(3);

console.log("applyToNumber with square:", applyToNumber(7, (inputNumber) => inputNumber * inputNumber));
console.log("doubleNumber(10):", doubleNumber(10));
console.log("tripleNumber(10):", tripleNumber(10));
console.log("typeof makeMultiplier(5):", typeof makeMultiplier(5));

// both kinds together: takes a callback AND returns a function
function makeLoggedFunction(originalFunction, labelText) {
  return function loggedVersion(inputNumber) {
    const outputValue = originalFunction(inputNumber);
    console.log(labelText + "(" + inputNumber + ") =", outputValue);
    return outputValue;
  };
}

const loggedDouble = makeLoggedFunction(doubleNumber, "double");
loggedDouble(21);

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// HOF = function ke argument ney othoba function return kore (ba duitai).
// map, filter, setTimeout sob HOF.
