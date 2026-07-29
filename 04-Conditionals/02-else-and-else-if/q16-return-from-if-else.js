/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q16
   ============================================================= */

// ---- QUESTION ----
// How does returning a value from inside an `if / else if` chain work in a
// function, and what happens if the chain has no final `else`?

// ---- EXPLANATION ----
// Once `return` runs, the function ends right there, no line after it runs.
// So using return means the chain doesn't even need an `else` -- return itself
// breaks out of the chain.
// But if no branch matches and there's no return at the end, the function
// automatically returns `undefined` -- this silent undefined is a big bug source.
// Fix: keep a default return at the end so every path returns a value.

// ---- CODE ----
function getGradeSafe(examScore) {
  if (examScore >= 90) {
    return "A";
  } else if (examScore >= 80) {
    return "B";
  } else if (examScore >= 50) {
    return "C";
  }
  return "F";
}

function getGradeBroken(examScore) {
  if (examScore >= 90) {
    return "A";
  } else if (examScore >= 80) {
    return "B";
  }
}

const scoreList = [95, 85, 60, 20];
for (let index = 0; index < scoreList.length; index++) {
  const examScore = scoreList[index];
  console.log("score " + examScore + " -> safe:", getGradeSafe(examScore), "| broken:", getGradeBroken(examScore));
}

console.log("Broken version's result when no branch matches:", getGradeBroken(10));

// ---- OUTPUT ----
// score 95 -> safe: A | broken: A
// score 85 -> safe: B | broken: B
// score 60 -> safe: C | broken: undefined
// score 20 -> safe: F | broken: undefined
// Broken version's result when no branch matches: undefined

// ---- ANSWER ----
// A return ends the function, so using return in a chain doesn't require an else.
// But without a default return at the end, the function silently gives undefined.
