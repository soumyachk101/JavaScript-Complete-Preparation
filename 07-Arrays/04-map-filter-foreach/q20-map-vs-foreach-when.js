/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q20
   ============================================================= */

// ---- QUESTION ----
// What is the practical difference between map() and forEach()?

// ---- BEKKHA (Bangla) ----
// map() -> notun array chai (transform). forEach() -> shudhu side effect chai.
// map()-er result na nile seta memory noshto - tokhon forEach()-i sothik.
// forEach() diye push kore notun array banano jay kintu map()-i choto ar porishkar.
// Rule: "notun data banachhi?" -> map. "shudhu kichu korchhi?" -> forEach.

// ---- CODE ----
const rupeeAmounts = [100, 250, 400];

const withGstList = rupeeAmounts.map(function (currentAmount) {
  return currentAmount * 1.18;
});

const manualList = [];
rupeeAmounts.forEach(function (currentAmount) {
  manualList.push(currentAmount * 1.18);
});

console.log("map diye ->", withGstList);
console.log("forEach + push diye ->", manualList);
console.log("result eki? ->", withGstList.join() === manualList.join());

// ---- OUTPUT ----
// map diye -> [ 118, 295, 472 ]
// forEach + push diye -> [ 118, 295, 472 ]
// result eki? -> true

// ---- UTTOR (short answer) ----
// Notun array chaile map(), shudhu kaj korate chaile forEach().
