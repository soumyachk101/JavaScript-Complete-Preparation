/* =============================================================
   05-Loops / 04-break-continue / Q03
   ============================================================= */

// ---- QUESTION ----
// Why is `continue` dangerous inside a while loop but safe inside a for loop?

// ---- EXPLANATION ----
// In a for loop, the update (i++) lives in the header — it still runs even
// with continue.
// In a while loop, the update lives inside the body — continue skips that
// line, the counter never increases, and you get an infinite loop.
// Fix: place the update BEFORE continue.

// ---- CODE ----
// safe in a for loop:
for (let index = 0; index < 5; index++) {
  if (index === 2) continue;      // i++ still runs
  process.stdout.write(index + " ");
}
console.log("<- for loop finished correctly");

// written correctly in a while loop:
let counter = 0;
while (counter < 5) {
  counter++;                       // update BEFORE
  if (counter === 3) continue;
  process.stdout.write(counter + " ");
}
console.log("<- while loop also finished correctly");

// ---- OUTPUT ----
// 0 1 3 4 <- for loop finished correctly
// 1 2 4 5 <- while loop also finished correctly

// ---- ANSWER ----
// In a while loop, continue skips the update. Place the update before continue.
