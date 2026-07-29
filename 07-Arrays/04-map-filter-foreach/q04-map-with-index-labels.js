/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you build a numbered list like "1. Rice" using map() and the index?

// ---- BEKKHA (Bangla) ----
// Index 0 theke shuru hoy, kintu manush 1 theke ganay -> tai index + 1 kori.
// Template literal use korle string joda-jori porishkar dekhay.
// Ei pattern-ta menu, invoice, ranking - shob jaygay lage.
// Trap: index + 1 bhule gele list "0." theke shuru hoye jabe.

// ---- CODE ----
const groceryItems = ["Rice", "Dal", "Mustard Oil"];

const numberedItems = groceryItems.map(function (currentItem, currentIndex) {
  return (currentIndex + 1) + ". " + currentItem;
});

numberedItems.forEach(function (line) {
  console.log(line);
});

// ---- OUTPUT ----
// 1. Rice
// 2. Dal
// 3. Mustard Oil

// ---- UTTOR (short answer) ----
// map()-er second parameter index dey; manush-er jonno index + 1 dekhate hoy.
