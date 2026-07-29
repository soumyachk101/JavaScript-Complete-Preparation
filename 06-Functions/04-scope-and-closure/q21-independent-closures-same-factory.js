/* =============================================================
   06-Functions / 04-scope-and-closure / Q21
   ============================================================= */

// ---- QUESTION ----
// If you call the same factory function twice, do the two returned closures share state or keep separate state?

// ---- EXPLANATION ----
// Every time the factory function is called, a COMPLETELY new lexical environment is created.
// So the two closures' variables are separate, changing one has no effect on the other.
// This is how closures can be used to create "instance"-like things, without a class.
// Common bug: keeping the variable OUTSIDE the factory - then all instances
// share the same variable and the counts get mixed up.
// Easy way to test: run two counters and see if the values are separate.

// ---- CODE ----
function createScoreKeeper(playerName) {
  let playerScore = 0;

  return {
    addPoints: function (pointValue) {
      playerScore = playerScore + pointValue;
      return playerName + " score -> " + playerScore;
    },
    getScore: function () {
      return playerScore;
    }
  };
}

const soumyaScore = createScoreKeeper("Soumya");
const rahulScore = createScoreKeeper("Rahul");

console.log(soumyaScore.addPoints(10));
console.log(soumyaScore.addPoints(5));
console.log(rahulScore.addPoints(3));
console.log("soumya total ->", soumyaScore.getScore());
console.log("rahul total ->", rahulScore.getScore());

let sharedWrongScore = 0;

function createBrokenScoreKeeper(playerName) {
  return {
    addPoints: function (pointValue) {
      sharedWrongScore = sharedWrongScore + pointValue;
      return playerName + " sees shared score -> " + sharedWrongScore;
    }
  };
}

const brokenOne = createBrokenScoreKeeper("PlayerOne");
const brokenTwo = createBrokenScoreKeeper("PlayerTwo");
console.log(brokenOne.addPoints(10));
console.log(brokenTwo.addPoints(1));

// ---- OUTPUT ----
// Soumya score -> 10
// Soumya score -> 15
// Rahul score -> 3
// soumya total -> 15
// rahul total -> 3
// PlayerOne sees shared score -> 10
// PlayerTwo sees shared score -> 11

// ---- ANSWER ----
// Every factory call creates a new environment, so closures keep separate state.
// Keeping the variable outside the factory makes everyone share it - that's the bug.
