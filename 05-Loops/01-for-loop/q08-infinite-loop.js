/* =============================================================
   05-Loops / 01-for-loop / Q08
   ============================================================= */

// ---- QUESTION ----
// What are the common mistakes that create an infinite for loop?

// ---- EXPLANATION ----
// Three common mistakes:
//   1) forgetting the update (the counter never increases)
//   2) update going the wrong direction (writing i-- when i++ is needed)
//   3) the condition never becomes false (i != 5 but i increases by 2 each time)
// A safety counter is shown below to demonstrate this — without it, the program would hang.

// ---- CODE ----
let safetyCounter = 0;

for (let value = 0; value !== 5; value += 2) {
  // value goes 0, 2, 4, 6, 8 ... never exactly equals 5 -> infinite
  safetyCounter++;
  if (safetyCounter > 5) {
    console.log("It was going infinite, breaking out. value =", value);
    break;
  }
}

// ---- OUTPUT ----
// It was going infinite, breaking out. value = 10

// ---- ANSWER ----
// It happens when the update is forgotten, goes the wrong direction, or the
// condition never becomes false. Use < or > for numbers, not !==.
