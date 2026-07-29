/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you use the index parameter of filter() to keep only even positions?

// ---- EXPLANATION ----
// Just like map(), filter() also receives (element, index, array).
// You can use the index to select based on position, like keeping even indexes.
// This is useful for alternating rows, dropping the first 3 items, and similar tasks.
// Remember indexes start at 0, so the "first item" is index 0.

// ---- CODE ----
const seatLabels = ["A1", "A2", "A3", "A4", "A5", "A6"];

const evenPositionSeats = seatLabels.filter(function (currentSeat, currentIndex) {
  return currentIndex % 2 === 0;
});
const afterFirstTwo = seatLabels.filter(function (currentSeat, currentIndex) {
  return currentIndex >= 2;
});

console.log("even index seats ->", evenPositionSeats);
console.log("dropping the first two ->", afterFirstTwo);

// ---- OUTPUT ----
// even index seats -> [ 'A1', 'A3', 'A5' ]
// dropping the first two -> [ 'A3', 'A4', 'A5', 'A6' ]

// ---- ANSWER ----
// filter() also has an index parameter, so you can select based on position.
