/* =============================================================
   08-Strings / 05-split-join-templates / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you turn one CSV line into named fields using split and destructuring?

// ---- BEKKHA (Bangla) ----
// CSV line split(",") kore array pai, tarpor destructuring diye
// meaningful naam die felte pari - index number mone rakha lage na.
// Number field string hisebe ase, tai Number() diye convert korte hobe.
// Trap: field-er bhitore comma thakle ei simple split bhenge jay.

// ---- CODE ----
const csvLine = "Soumya,22,Kolkata";
const [studentName, studentAgeText, studentCity] = csvLine.split(",");
const studentAge = Number(studentAgeText);

console.log("mul line        :", csvLine);
console.log("naam            :", studentName);
console.log("age text type   :", typeof studentAgeText);
console.log("age number type :", typeof studentAge, "->", studentAge + 1);
console.log("city            :", studentCity);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// split(",") + destructuring diye field-e naam dei; number field Number() diye convert korte hoy.
