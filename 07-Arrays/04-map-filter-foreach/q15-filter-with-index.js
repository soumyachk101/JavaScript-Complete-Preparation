/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you use the index parameter of filter() to keep only even positions?

// ---- BEKKHA (Bangla) ----
// map()-er moto filter()-o (element, index, array) pay.
// Index diye position-based select kora jay, jemon jugmo index rakha.
// Alternate row, prothom 3 ta bad deoa - ei sob kaje kaje lage.
// Mone rakho index 0 theke shuru, tai "first item" index 0.

// ---- CODE ----
const seatLabels = ["A1", "A2", "A3", "A4", "A5", "A6"];

const evenPositionSeats = seatLabels.filter(function (currentSeat, currentIndex) {
  return currentIndex % 2 === 0;
});
const afterFirstTwo = seatLabels.filter(function (currentSeat, currentIndex) {
  return currentIndex >= 2;
});

console.log("even index seats ->", evenPositionSeats);
console.log("prothom duita bad ->", afterFirstTwo);

// ---- OUTPUT ----
// even index seats -> [ 'A1', 'A3', 'A5' ]
// prothom duita bad -> [ 'A3', 'A4', 'A5', 'A6' ]

// ---- UTTOR (short answer) ----
// filter()-eo index parameter ache, tai position dekhe select kora jay.
