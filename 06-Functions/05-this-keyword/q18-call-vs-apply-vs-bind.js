/* =============================================================
   06-Functions / 05-this-keyword / Q18
   ============================================================= */

// ---- QUESTION ----
// What is the difference between call, apply and bind?

// ---- BEKKHA (Bangla) ----
// call ar apply function-ta EKHONI chalay ar result ferot dey. bind kichu-i
// chalay na, sudhu ekta notun function ferot dey jeta pore chalate hoy.
// Beginner-ra prai bind() likhe bhabe kaaj hoye gelo - kintu bind-er return
// value ke call na korle kichu-i hoy na.

// ---- CODE ----
function calculateTotal(taxRate) {
  return this.basePrice + this.basePrice * taxRate;
}

const productItem = { basePrice: 1000 };

console.log("call ->", calculateTotal.call(productItem, 0.1));
console.log("apply ->", calculateTotal.apply(productItem, [0.1]));

const boundCalculate = calculateTotal.bind(productItem);
console.log("bind ekhoni chalay na, typeof ->", typeof boundCalculate);
console.log("bind pore chalale ->", boundCalculate(0.1));

// ---- OUTPUT ----
// call -> 1100
// apply -> 1100
// bind ekhoni chalay na, typeof -> function
// bind pore chalale -> 1100

// ---- UTTOR (short answer) ----
// call/apply ekhoni chalay, bind pore chalanor jonno notun function dey.
