/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you accept any number of values in a constructor?

// ---- EXPLANATION ----
// A rest parameter collects every remaining argument into a real array, so the
// class can be created with two values or twenty.
// It must be the last parameter, and it is always an array, even when empty.
// The trap is confusing it with the old `arguments` object -> that is not a real
// array and does not exist in arrow functions.

// ---- CODE ----
class ScoreSheet {
  constructor(playerName, ...scoreValues) {
    this.playerName = playerName;
    this.scoreValues = scoreValues;
    this.totalScore = scoreValues.reduce((runningTotal, score) => runningTotal + score, 0);
  }
}

const busyPlayer = new ScoreSheet("Soumya", 10, 25, 30, 5);
const newPlayer = new ScoreSheet("Riya");

console.log("scores collected:", busyPlayer.scoreValues);
console.log("total score:", busyPlayer.totalScore);
console.log("is it a real array?", Array.isArray(busyPlayer.scoreValues));
console.log("empty rest is still an array:", newPlayer.scoreValues, newPlayer.totalScore);

// ---- OUTPUT ----
// scores collected: [ 10, 25, 30, 5 ]
// total score: 70
// is it a real array? true
// empty rest is still an array: [] 0

// ---- ANSWER ----
// A trailing rest parameter gathers the extra arguments into a real array, empty
// when none are passed.
