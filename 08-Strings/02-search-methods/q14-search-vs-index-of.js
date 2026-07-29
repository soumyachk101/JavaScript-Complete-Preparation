/* =============================================================
   08-Strings / 02-search-methods / Q14
   ============================================================= */

// ---- QUESTION ----
// What is the practical difference between search() and indexOf()?

// ---- BEKKHA (Bangla) ----
// indexOf() shudhu plain string khoje ar fromIndex support kore.
// search() regex khoje kintu start position ney -- second argument ignore hoy.
// Trap: indexOf-e regex dile ta string-e convert hoye jay, tai -1 ashe.
// Pattern lagle search(), simple word ar position lagle indexOf() nao.

// ---- CODE ----
const priceLine = "price is 30 dollars and 40 taka";

console.log("line ->", priceLine);
console.log("search regex digit ->", priceLine.search(/[0-9]+/));
console.log("indexOf with regex ->", priceLine.indexOf(/[0-9]+/));
console.log("indexOf with string ->", priceLine.indexOf("30"));
console.log("indexOf from 12 ->", priceLine.indexOf("0", 12));
console.log("search ignores 2nd arg ->", priceLine.search(/[0-9]+/, 12));

// ---- OUTPUT ----
// line -> price is 30 dollars and 40 taka
// search regex digit -> 9
// indexOf with regex -> -1
// indexOf with string -> 9
// indexOf from 12 -> 25
// search ignores 2nd arg -> 9

// ---- UTTOR (short answer) ----
// search() regex-e kaj kore kintu fromIndex ney na; indexOf() ulta -- string ar fromIndex.
