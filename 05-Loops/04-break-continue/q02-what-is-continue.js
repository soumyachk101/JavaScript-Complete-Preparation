/* =============================================================
   05-Loops / 04-break-continue / Q02
   ============================================================= */

// ---- QUESTION ----
// What does `continue` do, and how is it different from `break`?

// ---- EXPLANATION ----
// continue skips only THIS iteration and moves on to the next one.
// break stops the whole loop, continue only skips a single round.

// ---- CODE ----
const scoreList = [50, -1, 70, -1, 90];
let validTotal = 0;

for (let index = 0; index < scoreList.length; index++) {
  const currentScore = scoreList[index];

  if (currentScore === -1) {
    console.log("index", index, "-> invalid score, skip");
    continue;
  }

  validTotal += currentScore;
  console.log("index", index, "-> added", currentScore, "| total:", validTotal);
}

console.log("total of valid scores:", validTotal);

// ---- OUTPUT ----
// index 0 -> added 50 | total: 50
// index 1 -> invalid score, skip
// index 2 -> added 70 | total: 120
// index 3 -> invalid score, skip
// index 4 -> added 90 | total: 210
// total of valid scores: 210

// ---- ANSWER ----
// continue = skip this round. break = stop the whole loop.
