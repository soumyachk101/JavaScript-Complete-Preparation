/* =============================================================
   04-Conditionals / 05-switch-statement / Q04
   ============================================================= */

// ---- QUESTION ----
// What happens when you forget to write `break` at the end of a case? Show the
// buggy version and the fixed version.

// ---- BEKKHA (Bangla) ----
// break bhule gele JS porer case-er code-o chaliye dey -> ei ke fallthrough bole.
// Important: porer case-er value ar check hoy na, sudhu code cholte thake.
// Beginner-der sobcheye common switch bug ei ta.
// Fix: proti case-er sesh-e break likho (ba return use koro).

// ---- CODE ----
const selectedPlan = "basic";

console.log("--- WRONG WAY (break nei) ---");
switch (selectedPlan) {
  case "basic":
    console.log("basic plan -> 100 taka");
  case "pro":
    console.log("pro plan -> 300 taka");
  case "elite":
    console.log("elite plan -> 900 taka");
}

console.log("--- RIGHT WAY (break ache) ---");
switch (selectedPlan) {
  case "basic":
    console.log("basic plan -> 100 taka");
    break;
  case "pro":
    console.log("pro plan -> 300 taka");
    break;
  case "elite":
    console.log("elite plan -> 900 taka");
    break;
}

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// break na dile match-er por-er sob case-er code-o cholé (fallthrough bug).
// Proti case-er sesh-e break dile sudhu ekta case cholé.
