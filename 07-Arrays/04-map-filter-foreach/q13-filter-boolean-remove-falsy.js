/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q13
   ============================================================= */

// ---- QUESTION ----
// What does filter(Boolean) do and which values does it remove?

// ---- BEKKHA (Bangla) ----
// Boolean nijei ekta function - value dile true/false ferot dey.
// filter(Boolean) mane protita element-ke Boolean() diye check kora.
// Falsy total 6 ta: false, 0, "", null, undefined, NaN - egulo bad jabe.
// Sabdhan: "0" (string) ar [] truthy, tai egulo bad jabe na.

// ---- CODE ----
const messyValues = [0, "Rice", "", null, 42, undefined, NaN, false, "0", []];

const cleanValues = messyValues.filter(Boolean);

console.log("messyValues length ->", messyValues.length);
console.log("cleanValues ->", cleanValues);
console.log("Boolean('0') ->", Boolean("0"), "| Boolean([]) ->", Boolean([]));

// ---- OUTPUT ----
// messyValues length -> 10
// cleanValues -> [ 'Rice', 42, '0', [] ]
// Boolean('0') -> true | Boolean([]) -> true

// ---- UTTOR (short answer) ----
// filter(Boolean) 6 ta falsy value bad dey; "0" ar [] truthy tai theke jay.
