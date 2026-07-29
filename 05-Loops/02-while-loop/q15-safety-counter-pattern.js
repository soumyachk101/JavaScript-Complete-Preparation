/* =============================================================
   05-Loops / 02-while-loop / Q15
   ============================================================= */

// ---- QUESTION ----
// What is the safety counter pattern and when should a while loop use one?

// ---- EXPLANATION ----
// Some loops depend on data that might never satisfy the exit condition — bad
// input, a value that never converges, a server that never answers.
// A safety counter is a second variable that counts passes and forces the loop
// to stop after a hard maximum, so a bug becomes a clear error instead of a
// frozen program.
// Add one whenever the exit depends on something outside your direct control,
// and treat hitting the limit as a real failure worth reporting.

// ---- CODE ----
function findFirstMultiple(startNumber, divisorNumber) {
  let currentNumber = startNumber;
  let safetyCounter = 0;
  const maxPasses = 50;

  while (currentNumber % divisorNumber !== 0) {
    currentNumber++;
    safetyCounter++;
    if (safetyCounter >= maxPasses) {
      throw new Error("safety counter hit " + maxPasses + " passes, giving up");
    }
  }

  console.log("found", currentNumber, "after", safetyCounter, "passes");
  return currentNumber;
}

findFirstMultiple(17, 5);

// A case where the condition can never become true — the counter saves us.
try {
  findFirstMultiple(3, 0);
} catch (loopError) {
  console.log("caught:", loopError.message);
}

// ---- OUTPUT ----
// found 20 after 3 passes
// caught: safety counter hit 50 passes, giving up

// ---- ANSWER ----
// A safety counter counts loop passes and aborts after a fixed maximum, turning
// a would-be infinite loop into a visible, catchable error.
