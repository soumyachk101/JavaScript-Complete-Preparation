/* =============================================================
   05-Loops / 02-while-loop / Q08
   ============================================================= */

// ---- QUESTION ----
// Loop over an array using while instead of for.

// ---- BEKKHA (Bangla) ----
// index variable baire banate hobe, ar bhitore index++ korte hobe.
// Kaj eki, kintu for-e sob ek line-e thake bole array-r jonno for beshi
// bhalo — bhul kom hoy.

// ---- CODE ----
const cityList = ["Kolkata", "Delhi", "Mumbai"];
let index = 0;

while (index < cityList.length) {
  console.log(index, "->", cityList[index]);
  index++;
}

// ---- OUTPUT ----
// 0 -> Kolkata
// 1 -> Delhi
// 2 -> Mumbai

// ---- UTTOR (short answer) ----
// let index = 0 baire, while (index < arr.length) { ...; index++ }.
