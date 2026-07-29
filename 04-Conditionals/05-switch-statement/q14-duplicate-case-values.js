/* =============================================================
   04-Conditionals / 05-switch-statement / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens if the same value appears in two different `case` labels?

// ---- EXPLANATION ----
// JS gives no error, it silently allows duplicate cases.
// Matching happens from top to bottom, so the first case wins.
// The second duplicate case will never run -> dead code.
// This bug hides easily in a large switch, so keep case values unique.

// ---- CODE ----
function checkStatus(statusCode) {
  switch (statusCode) {
    case 200:
      console.log(statusCode, "-> first 200 case (this one runs)");
      break;
    case 404:
      console.log(statusCode, "-> not found");
      break;
    case 200:
      console.log(statusCode, "-> second 200 case (this will never run)");
      break;
    default:
      console.log(statusCode, "-> unknown status");
  }
}

checkStatus(200);
checkStatus(404);
checkStatus(500);

// ---- OUTPUT ----
// 200 -> first 200 case (this one runs)
// 404 -> not found
// 500 -> unknown status

// ---- ANSWER ----
// A duplicate case value causes no error, the first matching one wins.
// The later duplicate case becomes dead code.
