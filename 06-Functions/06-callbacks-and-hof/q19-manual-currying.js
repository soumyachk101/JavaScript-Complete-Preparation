/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q19
   ============================================================= */

// ---- QUESTION ----
// What is currying, and how do you manually convert a three-argument function into a chain of single-argument functions?

// ---- BEKKHA (Bangla) ----
// Currying mane ekta function jeta (a, b, c) ney, take bhenge (a)(b)(c) banano.
// Protita call ekta notun function return kore ja aager argument closure e mone rakhe.
// Keno dorkar: aage kichu argument fix kore reusable specialised function banano jay,
// jemon addTax(0.1) tarpor sudhu price pathalei hoy.
// Common bug: majhkhane ek jayga te call miss kora - curriedAdd(1, 2) likhle 2 ta drop hoy
// ar tumi function pao, number na. Sob argument alada paren e dite hobe.

// ---- CODE ----
function normalAdd(firstNumber, secondNumber, thirdNumber) {
  return firstNumber + secondNumber + thirdNumber;
}
console.log("normalAdd(1, 2, 3):", normalAdd(1, 2, 3));

function curriedAdd(firstNumber) {
  return function (secondNumber) {
    return function (thirdNumber) {
      return firstNumber + secondNumber + thirdNumber;
    };
  };
}
console.log("curriedAdd(1)(2)(3):", curriedAdd(1)(2)(3));

// same thing with arrows, much shorter
const curriedMultiply = (firstNumber) => (secondNumber) => (thirdNumber) => firstNumber * secondNumber * thirdNumber;
console.log("curriedMultiply(2)(3)(4):", curriedMultiply(2)(3)(4));

// the real benefit: fix the first argument once, reuse it
const addTenTo = curriedAdd(10);
console.log("addTenTo(5)(1):", addTenTo(5)(1));
console.log("addTenTo(20)(2):", addTenTo(20)(2));

const applyTaxRate = (taxRate) => (basePrice) => basePrice + basePrice * taxRate;
const applyFivePercentTax = applyTaxRate(0.05);
console.log("applyFivePercentTax(1000):", applyFivePercentTax(1000));
console.log("price list with tax:", [100, 200].map(applyFivePercentTax));

// the common mistake
console.log("typeof curriedAdd(1, 2):", typeof curriedAdd(1, 2));

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// Currying: f(a, b, c) ke f(a)(b)(c) banano, protibar closure e argument jomo hoy.
// Ek jayga te comma diye dile baki argument drop hoy.
