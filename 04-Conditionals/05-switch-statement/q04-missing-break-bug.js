/* =============================================================
   04-Conditionals / 05-switch-statement / Q04
   ============================================================= */

// ---- QUESTION ----
// What happens when you forget to write `break` at the end of a case? Show the
// buggy version and the fixed version.

// ---- EXPLANATION ----
// Forgetting break makes JS keep running the next case's code too -> this is called fallthrough.
// Important: the next case's value isn't checked again, its code just keeps running.
// This is the most common switch bug for beginners.
// Fix: write break at the end of every case (or use return).

// ---- CODE ----
const selectedPlan = "basic";

console.log("--- WRONG WAY (no break) ---");
switch (selectedPlan) {
  case "basic":
    console.log("basic plan -> 100 taka");
  case "pro":
    console.log("pro plan -> 300 taka");
  case "elite":
    console.log("elite plan -> 900 taka");
}

console.log("--- RIGHT WAY (has break) ---");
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
// --- WRONG WAY (no break) ---
// basic plan -> 100 taka
// pro plan -> 300 taka
// elite plan -> 900 taka
// --- RIGHT WAY (has break) ---
// basic plan -> 100 taka

// ---- ANSWER ----
// Without a break, all the following cases' code runs too after a match (fallthrough bug).
// With a break at the end of each case, only one case runs.
