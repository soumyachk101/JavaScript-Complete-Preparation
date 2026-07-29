/* =============================================================
   08-Strings / 02-search-methods / Q13
   ============================================================= */

// ---- QUESTION ----
// How does the search() method find a pattern and what does it return?

// ---- BEKKHA (Bangla) ----
// search() regex pattern-er first match-er index dey, na paile -1.
// Fixed word noy, pattern khujte hole (jemon je kono digit) eta lage.
// Trap: search() kono fromIndex ney na, tai partial scan kora jay na.
// Return type number, tai indexOf-er motoi === -1 diye check korte hoy.

// ---- CODE ----
const invoiceLine = "Invoice total is 4500 taka";

console.log("line ->", invoiceLine);
console.log("first digit at ->", invoiceLine.search(/[0-9]/));
console.log("first number group at ->", invoiceLine.search(/[0-9]+/));
console.log("word total at ->", invoiceLine.search(/total/));
console.log("missing pattern ->", invoiceLine.search(/[!@#]/));

// ---- OUTPUT ----
// line -> Invoice total is 4500 taka
// first digit at -> 17
// first number group at -> 17
// word total at -> 8
// missing pattern -> -1

// ---- UTTOR (short answer) ----
// search() regex-er first match-er index dey, na peleto -1.
