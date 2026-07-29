/* =============================================================
   06-Functions / 05-this-keyword / Q18
   ============================================================= */

// ---- QUESTION ----
// What is the difference between call, apply and bind?

// ---- EXPLANATION ----
// call and apply run the function RIGHT NOW and return the result. bind
// doesn't run anything, it just returns a new function to be run later.
// Beginners often write bind() and think the job is done - but nothing
// happens unless the return value of bind is called.

// ---- CODE ----
function calculateTotal(taxRate) {
  return this.basePrice + this.basePrice * taxRate;
}

const productItem = { basePrice: 1000 };

console.log("call ->", calculateTotal.call(productItem, 0.1));
console.log("apply ->", calculateTotal.apply(productItem, [0.1]));

const boundCalculate = calculateTotal.bind(productItem);
console.log("bind doesn't run immediately, typeof ->", typeof boundCalculate);
console.log("bind run later ->", boundCalculate(0.1));

// ---- OUTPUT ----
// call -> 1100
// apply -> 1100
// bind doesn't run immediately, typeof -> function
// bind run later -> 1100

// ---- ANSWER ----
// call/apply run immediately, bind gives a new function to run later.
