/* =============================================================
   05-Loops / 03-do-while-loop / Q04
   ============================================================= */

// ---- QUESTION ----
// Do `break` and `continue` work inside a do-while loop?

// ---- EXPLANATION ----
// Yes, both work.
// WARNING: continue jumps straight to the condition check — so the update
// line must be placed BEFORE continue, otherwise you get an infinite loop.

// ---- CODE ----
let numberToCheck = 0;

do {
  numberToCheck++;              // update — BEFORE continue

  if (numberToCheck % 2 === 0) {
    continue;                   // skip if even
  }

  if (numberToCheck > 7) {
    console.log("exceeded 7, breaking");
    break;
  }

  console.log("odd number:", numberToCheck);
} while (numberToCheck < 20);

// ---- OUTPUT ----
// odd number: 1
// odd number: 3
// odd number: 5
// odd number: 7
// exceeded 7, breaking

// ---- ANSWER ----
// Both work. But the update must be written before continue.
