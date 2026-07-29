/* =============================================================
   05-Loops / 04-break-continue / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `break` and `return` inside a loop?

// ---- EXPLANATION ----
// break  -> exits only the loop; the rest of the function's code still runs.
// return -> exits the whole function; the rest of the function's code does not run.

// ---- CODE ----
function withBreak(numberList) {
  for (const currentNumber of numberList) {
    if (currentNumber < 0) break;
  }
  console.log("  withBreak: the line after the loop ran");
  return "reached here even after break";
}

function withReturn(numberList) {
  for (const currentNumber of numberList) {
    if (currentNumber < 0) return "function ended immediately";
  }
  console.log("  withReturn: this line did not run");
  return "no negative number found";
}

console.log(withBreak([1, -2, 3]));
console.log(withReturn([1, -2, 3]));

// ---- OUTPUT ----
//   withBreak: the line after the loop ran
// reached here even after break
// function ended immediately

// ---- ANSWER ----
// break only exits the loop, return exits the whole function.
