/* =============================================================
   14-Error-Handling / 06-async-errors / Q16
   ============================================================= */

// ---- QUESTION ----
// What does Promise.race settle with, and what happens to the losers?

// ---- EXPLANATION ----
// Promise.race copies the outcome of whichever promise settles first, whether
// that outcome is a value or a rejection.
// A fast rejection therefore beats a slow success: race is about being first,
// not about succeeding.
// The losing promises are never cancelled. They keep running in the background
// and their eventual result is simply ignored.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

function settleAfter(label, milliseconds) {
  return delay(milliseconds).then(() => label);
}

function failAfter(label, milliseconds) {
  return delay(milliseconds).then(() => {
    throw new Error(label);
  });
}

async function main() {
  const winner = await Promise.race([
    settleAfter("slow reply", 25),
    settleAfter("fast reply", 5),
  ]);
  console.log("race winner:", winner);

  let loserFinished = false;
  const slowLoser = settleAfter("late success", 25).then((value) => {
    loserFinished = true;
    return value;
  });

  try {
    await Promise.race([failAfter("early failure", 5), slowLoser]);
  } catch (error) {
    console.log("race rejected because the first to settle failed:", error.message);
    console.log("had the loser finished at that moment?", loserFinished);
  }

  await delay(30);
  console.log("the loser still completed on its own later?", loserFinished);
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// Promise.race adopts the first settled outcome, success or failure, and the
// slower promises keep running with their results discarded.
