/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q07
   ============================================================= */

// ---- QUESTION ----
// How does the `Boolean()` function convert any value into a real boolean,
// and how is it different from just using the value inside an `if`?

// ---- BEKKHA (Bangla) ----
// Boolean(value) same coercion niyom cholay ja if (value) bhitore cholé.
// Fark holo: Boolean() ekta ashol boolean RETURN kore, jeta store kora jay.
// if (value) sudhu decision ney, kono value fire dey na.
// Debug korar somoy Boolean(value) print kore dekha khub kaje dey.
// Ekta bhul: new Boolean(false) - eta object, tai truthy. new kokhono na.

// ---- CODE ----
console.log("Boolean(1) =", Boolean(1));
console.log("Boolean(0) =", Boolean(0));
console.log('Boolean("hello") =', Boolean("hello"));
console.log('Boolean("") =', Boolean(""));
console.log("Boolean(null) =", Boolean(null));
console.log("Boolean(undefined) =", Boolean(undefined));
console.log("Boolean([]) =", Boolean([]));
console.log("Boolean({}) =", Boolean({}));

const discountValue = 0;
const isDiscountActive = Boolean(discountValue);
console.log("discountValue =", discountValue);
console.log("isDiscountActive =", isDiscountActive, "-> type:", typeof isDiscountActive);

// ---- OUTPUT ----
// Boolean(1) = true
// Boolean(0) = false
// Boolean("hello") = true
// Boolean("") = false
// Boolean(null) = false
// Boolean(undefined) = false
// Boolean([]) = true
// Boolean({}) = true
// discountValue = 0
// isDiscountActive = false -> type: boolean

// ---- UTTOR (short answer) ----
// Boolean(value) same truthy/falsy niyome value-take ashol boolean baniye return kore.
// if (value) sudhu branch ney, Boolean() result-ta variable-e rakhte dey.
