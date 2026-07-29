/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q06
   ============================================================= */

// ---- QUESTION ----
// Does sort() create a new array or change the original one, and what does the
// return value of sort() actually point to?

// ---- BEKKHA (Bangla) ----
// sort() in-place kaj kore - original array-tai bodle jay.
// Ar return value kono notun array noy, ekdom oi purono array-r same reference.
// Tai (sortedList === originalList) true ashe, dujon-i ek-i array.
// Boro bug ekhane: tumi "ekta sorted copy" chaichile, kintu original nosto holo,
// ar onno jaygay je variable oi array-ke dhore ache seta-o bodle gelo.
// Original bachate hole age copy nao, tarpor sort koro.

// ---- CODE ----
const stockQuantities = [40, 5, 18, 2];
console.log("Step 1 - before sort ->", stockQuantities);

const sortedQuantities = stockQuantities.sort(function (firstQuantity, secondQuantity) {
  return firstQuantity - secondQuantity;
});

console.log("Step 2 - returned array ->", sortedQuantities);
console.log("Step 3 - original array after sort ->", stockQuantities);
console.log("Step 4 - same reference? ->", sortedQuantities === stockQuantities);

sortedQuantities.push(999);
console.log("Step 5 - push on the copy also changed original ->", stockQuantities);

// ---- OUTPUT ----
// (auto)

// ---- UTTOR (short answer) ----
// sort() original array-ke bodle dey ebong sei same array-r reference-i return kore.
// Copy chai? age [...list] koro, tarpor sort koro.
