/* =============================================================
   06-Functions / 04-scope-and-closure / Q02
   ============================================================= */

// ---- QUESTION ----
// What is function scope, and what happens when you try to read a function's local variable from outside that function?

// ---- BEKKHA (Bangla) ----
// Function scope mane function er bhitore declare kora variable shudhu oi function er bhitorei bache.
// Function ses hole oi variable memory theke chole jay, tai baire theke access korle ReferenceError ashe.
// var, let, const - tinta i function er bhitor declare korle baire invisible thake.
// Common bug: function er bhitor kaj kore result ta bhitorer variable e rekhe baire print korar chesta kora.
// Thik upay holo value ta return kora, tarpor baire ekta variable e dhora.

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

// ---- UTTOR (short answer) ----
// Function er bhitorer variable baire theke pawa jay na, ReferenceError ashe.
// Baire lagle value ta return kore nite hobe.
