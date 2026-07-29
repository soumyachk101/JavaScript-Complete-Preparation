/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q16
   ============================================================= */

// ---- QUESTION ----
// How does returning a value from inside an `if / else if` chain work in a
// function, and what happens if the chain has no final `else`?

// ---- BEKKHA (Bangla) ----
// `return` chollei function tokhon-i sesh, niche-r kono line ar cholé na.
// Tai return use korle `else` chhara-o kaj hoy -- return nijei chain break kore.
// Kintu jodi kono branch match na kore ar shesh-e return na thake, function
// automatically `undefined` return kore -- ei silent undefined boro bug.
// Fix: shesh-e ekta default return rakho, tahole sob path-e value ase.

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

console.log("Broken version-e kono branch na milley result:", getGradeBroken(10));

// ---- OUTPUT ----
// score 95 -> safe: A | broken: A
// score 85 -> safe: B | broken: B
// score 60 -> safe: C | broken: undefined
// score 20 -> safe: F | broken: undefined
// Broken version-e kono branch na milley result: undefined

// ---- UTTOR (short answer) ----
// return holei function sesh, tai chain-e return dile else lekha baddhotamulok noy.
// Kintu shesh-e default return na thakle function chup kore undefined dey.
