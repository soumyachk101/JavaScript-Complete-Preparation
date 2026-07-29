/* =============================================================
   08-Strings / 03-extract-and-slice / Q09
   ============================================================= */

// ---- QUESTION ----
// What does substring do when the start index is larger than the end index?

// ---- BEKKHA (Bangla) ----
// substring chupchap argument dui-ta SWAP kore ney - substring(4, 1)
// asole substring(1, 4) hoye jay. Slice ekhane faka string dito.
// Ei silent swap-er karone bug dhora kothin hoy, karon code kono error
// dey na kintu bhul tukro fire ashe.

// ---- CODE ----
const productName = "Notebook";

console.log("substring(5, 2) ->", productName.substring(5, 2));
console.log("substring(2, 5) ->", productName.substring(2, 5));
console.log("slice(5, 2) ->", JSON.stringify(productName.slice(5, 2)));

// ---- OUTPUT ----
// substring(5, 2) -> teb
// substring(2, 5) -> teb
// slice(5, 2) -> ""

// ---- UTTOR (short answer) ----
// substring ulta argument peley swap kore ney, slice faka string dey.
