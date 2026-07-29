/* =============================================================
   06-Functions / 04-scope-and-closure / Q21
   ============================================================= */

// ---- QUESTION ----
// If you call the same factory function twice, do the two returned closures share state or keep separate state?

// ---- BEKKHA (Bangla) ----
// Protibar factory function call korle ekta EKDOM notun lexical environment toiri hoy.
// Tai duita closure er variable alada alada, ekta change korle onno tay kono effect pore na.
// Ei jonno i closure diye "instance" er moto jinis banano jay, class chara.
// Common bug: factory er BAIRE variable rekhe dewa - tokhon shob instance same variable share kore ar count mishe jay.
// Test korar sohoj upay: duita counter chaliye dekho value alada ki na.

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

// ---- UTTOR (short answer) ----
// Protita factory call notun environment banay, tai closure gulo alada state rakhe.
// Variable factory er baire rakhle sobai share kore fele - seta i bug.
