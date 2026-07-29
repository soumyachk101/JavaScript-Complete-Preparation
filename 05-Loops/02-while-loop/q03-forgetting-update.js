/* =============================================================
   05-Loops / 02-while-loop / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens if you forget the update statement inside a while loop?

// ---- EXPLANATION ----
// The condition never becomes false — infinite loop. In a browser, the tab
// freezes; in Node, the process hangs (you'd need Ctrl+C).
// Below, the mistake is shown deliberately, but a safety counter prevents it
// from actually hanging.

// ---- CODE ----
let counterValue = 0;
let safetyLimit = 0;

while (counterValue < 3) {
  safetyLimit++;
  if (safetyLimit > 5) {
    console.log("counterValue never increased, so breaking out");
    break;
  }
  // counterValue++;   <- forgetting this causes an infinite loop
}

console.log("body ran:", safetyLimit, "times | counterValue:", counterValue);

// ---- OUTPUT ----
// counterValue never increased, so breaking out
// body ran: 6 times | counterValue: 0

// ---- ANSWER ----
// You get an infinite loop. Write the update line as soon as you write while.
