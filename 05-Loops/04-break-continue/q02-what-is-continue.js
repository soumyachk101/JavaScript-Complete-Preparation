/* =============================================================
   05-Loops / 04-break-continue / Q02
   ============================================================= */

// ---- QUESTION ----
// What does `continue` do, and how is it different from `break`?

// ---- BEKKHA (Bangla) ----
// continue sudhu EI iteration-ta baad dey ar porer iteration-e chole jay.
// break puro loop thamay, continue sudhu ekta round skip kore.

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
  console.log("index", index, "-> jog korlam", currentScore, "| total:", validTotal);
}

console.log("valid score-er total:", validTotal);

// ---- OUTPUT ----
// index 0 -> jog korlam 50 | total: 50
// index 1 -> invalid score, skip
// index 2 -> jog korlam 70 | total: 120
// index 3 -> invalid score, skip
// index 4 -> jog korlam 90 | total: 210
// valid score-er total: 210

// ---- UTTOR (short answer) ----
// continue = ei round skip. break = puro loop bondho.
