/* =============================================================
   06-Functions / 04-scope-and-closure / Q02
   ============================================================= */

// ---- QUESTION ----
// What is function scope, and what happens when you try to read a function's local variable from outside that function?

// ---- EXPLANATION ----
// Function scope means a variable declared inside a function only lives inside that function.
// Once the function ends, that variable leaves memory, so accessing it from outside gives a ReferenceError.
// var, let, const - all three stay invisible from outside when declared inside a function.
// Common bug: doing work inside a function, storing the result in a local
// variable, and then trying to print it outside.
// The right way is to return the value, then capture it in a variable outside.

// ---- CODE ----
function calculateTotal() {
  var itemCount = 3;
  let unitPrice = 250;
  const shippingCost = 50;
  const totalPrice = itemCount * unitPrice + shippingCost;
  console.log("inside calculateTotal, itemCount ->", itemCount);
  console.log("inside calculateTotal, totalPrice ->", totalPrice);
  return totalPrice;
}

const returnedTotal = calculateTotal();
console.log("returned value outside ->", returnedTotal);

try {
  console.log(totalPrice);
} catch (error) {
  console.log("reading local from outside ->", error.message);
}

try {
  console.log(itemCount);
} catch (error) {
  console.log("even var is hidden ->", error.message);
}

// ---- OUTPUT ----
// inside calculateTotal, itemCount -> 3
// inside calculateTotal, totalPrice -> 800
// returned value outside -> 800
// reading local from outside -> totalPrice is not defined
// even var is hidden -> itemCount is not defined

// ---- ANSWER ----
// A function's local variable can't be reached from outside, it gives a ReferenceError.
// If it's needed outside, return the value and capture it there.
