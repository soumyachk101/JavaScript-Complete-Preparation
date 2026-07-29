/* =============================================================
   08-Strings / 05-split-join-templates / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you turn one CSV line into named fields using split and destructuring?

// ---- EXPLANATION ----
// Splitting a CSV line with split(",") gives an array, and then
// destructuring lets you assign meaningful names — no need to remember index numbers.
// A number field arrives as a string, so you need to convert it with Number().
// Trap: if a field itself contains a comma, this simple split approach breaks.

// ---- CODE ----
const csvLine = "Soumya,22,Kolkata";
const [studentName, studentAgeText, studentCity] = csvLine.split(",");
const studentAge = Number(studentAgeText);

console.log("original line        :", csvLine);
console.log("name            :", studentName);
console.log("age text type   :", typeof studentAgeText);
console.log("age number type :", typeof studentAge, "->", studentAge + 1);
console.log("city            :", studentCity);

// ---- OUTPUT ----
// original line        : Soumya,22,Kolkata
// name            : Soumya
// age text type   : string
// age number type : number -> 23
// city            : Kolkata

// ---- ANSWER ----
// Use split(",") + destructuring to name the fields; convert number fields with Number().
