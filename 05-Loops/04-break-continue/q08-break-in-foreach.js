/* =============================================================
   05-Loops / 04-break-continue / Q08
   ============================================================= */

// ---- QUESTION ----
// Can you use `break` inside `forEach`? If not, what should you use?

// ---- BEKKHA (Bangla) ----
// forEach-e break dile SyntaxError — karon body-ta ekta callback function,
// loop noy. forEach puro array ghurbei.
// Bikolpo:
//   - for...of  -> break cholé
//   - some()    -> true return korle theme jay
//   - find()    -> prothom match peye theme jay

// ---- CODE ----
const numberList = [1, 2, 3, 4, 5];
let visitedCount = 0;

// forEach — thamano jay na
numberList.forEach(function (currentNumber) {
  visitedCount++;
  if (currentNumber === 3) return;    // sudhu ei callback theke bere ashe
});
console.log("forEach koyta element dekhlo:", visitedCount);

// for...of — thamano jay
visitedCount = 0;
for (const currentNumber of numberList) {
  visitedCount++;
  if (currentNumber === 3) break;
}
console.log("for...of koyta element dekhlo:", visitedCount);

// ---- OUTPUT ----
// forEach koyta element dekhlo: 5
// for...of koyta element dekhlo: 3

// ---- UTTOR (short answer) ----
// forEach-e break cholé na. for...of, some(), ba find() use koro.
