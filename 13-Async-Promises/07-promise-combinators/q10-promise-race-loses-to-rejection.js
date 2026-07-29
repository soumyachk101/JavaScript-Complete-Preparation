/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q10
   ============================================================= */

// ---- QUESTION ----
// What happens in Promise.race when the fastest promise is the one that
// rejects?

// ---- EXPLANATION ----
// The race rejects. Promise.race does not prefer success, it simply mirrors the
// first settlement of any kind.
// So a quick failure hides a slower success that would have arrived later.
// If you actually want "first one that succeeds", that is Promise.any, not
// Promise.race.
// Trap: using Promise.race across redundant servers and being surprised that one
// fast error takes the whole call down.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

function failAfter(milliseconds, errorMessage) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error(errorMessage)), milliseconds);
  });
}

async function main() {
  try {
    const raceValue = await Promise.race([
      failAfter(25, "primary server refused"),
      delay(120, "backup server answered"),
    ]);
    console.log("never reached:", raceValue);
  } catch (caughtError) {
    console.log("race rejected with:", caughtError.message);
  }

  const anyValue = await Promise.any([
    failAfter(25, "primary server refused"),
    delay(120, "backup server answered"),
  ]);
  console.log("Promise.any on the same pair:", anyValue);
}

main();

// ---- OUTPUT ----

// ---- ANSWER ----
// The fastest rejection wins the race and rejects it; use Promise.any when you
// want the first successful result instead.
