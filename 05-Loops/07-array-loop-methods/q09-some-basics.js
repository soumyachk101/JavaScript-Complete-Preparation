/* =============================================================
   05-Loops / 07-array-loop-methods / Q09
   ============================================================= */

// ---- QUESTION ----
// What does some() return, and when does it stop checking?

// ---- BEKKHA (Bangla) ----
// some() jiggesh kore "at least ekta element ki shorto meets kore?" ar
// true/false dey. Prothom true paoyar sathe sathe thame — mane eta ekta
// break-wala loop. Trap: khali array-te some() ALWAYS false dey.
// filter(...).length > 0 er theke some() bhalo, karon puro array scan lage na.

// ---- CODE ----
const scoreList = [45, 88, 32];

const hasPassingScore = scoreList.some((currentScore) => {
  console.log("Check korchi:", currentScore);
  return currentScore >= 80;
});

console.log("Keu pass korlo?", hasPassingScore);
console.log("Khali array-te some:", [].some((currentScore) => currentScore > 0));

// ---- OUTPUT ----
// Check korchi: 45
// Check korchi: 88
// Keu pass korlo? true
// Khali array-te some: false

// ---- UTTOR (short answer) ----
// some = "at least ekta?" -> boolean, prothom true-te thame, khali array-e false.
