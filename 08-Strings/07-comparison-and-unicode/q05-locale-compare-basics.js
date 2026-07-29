/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q05
   ============================================================= */

// ---- QUESTION ----
// What does localeCompare return, and what do the three possible values mean?

// ---- BEKKHA (Bangla) ----
// localeCompare number return kore - negative mane caller string age ashe,
// 0 mane dutoi same position, positive mane caller string pore ashe.
// Exact -1/1 guarantee nei, sudhu sign-tai guaranteed - tai
// result === -1 na likhe result < 0 likha safe.
// Eta code unit noy, language rule mene compare kore.

// ---- CODE ----
const nameAmit = "Amit";
const nameBimal = "Bimal";

console.log("Amit vs Bimal ->", nameAmit.localeCompare(nameBimal));
console.log("Bimal vs Amit ->", nameBimal.localeCompare(nameAmit));
console.log("Amit vs Amit ->", nameAmit.localeCompare(nameAmit));

const comparisonResult = nameAmit.localeCompare(nameBimal);
console.log("safe check -> Amit comes first?", comparisonResult < 0);

console.log("locale aware -> apple vs Zebra ->", "apple".localeCompare("Zebra"));
console.log("code unit way -> apple < Zebra ->", "apple" < "Zebra");

// ---- OUTPUT ----
// Amit vs Bimal -> -1
// Bimal vs Amit -> 1
// Amit vs Amit -> 0
// safe check -> Amit comes first? true
// locale aware -> apple vs Zebra -> -1
// code unit way -> apple < Zebra -> false

// ---- UTTOR (short answer) ----
// Negative = age, 0 = same, positive = pore.
// Sign check koro (< 0), exact -1 er upor bharsha korio na.
