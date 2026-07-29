/* =============================================================
   05-Loops / 04-break-continue / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `break` and `return` inside a loop?

// ---- BEKKHA (Bangla) ----
// break  -> sudhu loop theke bere ashe, function-er baki code cholé.
// return -> puro function theke bere ashe, function-er baki code cholé na.

// ---- CODE ----
function withBreak(numberList) {
  for (const currentNumber of numberList) {
    if (currentNumber < 0) break;
  }
  console.log("  withBreak: loop-er porer line chollo");
  return "break-er por-o ekhane pouchhalam";
}

function withReturn(numberList) {
  for (const currentNumber of numberList) {
    if (currentNumber < 0) return "sathe sathe function sesh";
  }
  console.log("  withReturn: ei line cholé ni");
  return "negative pai ni";
}

console.log(withBreak([1, -2, 3]));
console.log(withReturn([1, -2, 3]));

// ---- OUTPUT ----
//   withBreak: loop-er porer line chollo
// break-er por-o ekhane pouchhalam
// sathe sathe function sesh

// ---- UTTOR (short answer) ----
// break sudhu loop chare, return puro function chare.
