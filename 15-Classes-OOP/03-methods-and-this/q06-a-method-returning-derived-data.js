/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q06
   ============================================================= */

// ---- QUESTION ----
// Why is a method that recomputes a value better than a stored copy?

// ---- EXPLANATION ----
// A method runs at the moment you call it, so it always reflects the current
// fields, while a value stored in the constructor is frozen at construction time.
// Store raw facts, derive everything else on demand.
// The trap is caching a derived value for speed and then forgetting to refresh it
// when the inputs change.

// ---- CODE ----
class ExamScores {
  constructor(scoreList) {
    this.scoreList = scoreList;
    this.averageAtConstruction = this.computeAverage();
  }

  computeAverage() {
    const total = this.scoreList.reduce((runningTotal, score) => runningTotal + score, 0);
    return total / this.scoreList.length;
  }

  highestScore() {
    return Math.max(...this.scoreList);
  }
}

const termScores = new ExamScores([60, 70, 80]);
console.log("average now:", termScores.computeAverage());
console.log("highest now:", termScores.highestScore());

termScores.scoreList.push(100);
console.log("after adding 100, method says:", termScores.computeAverage());
console.log("stored copy is stale:", termScores.averageAtConstruction);
console.log("highest now:", termScores.highestScore());

// ---- OUTPUT ----
// average now: 70
// highest now: 80
// after adding 100, method says: 77.5
// stored copy is stale: 70
// highest now: 100

// ---- ANSWER ----
// A method recomputes from the live fields on every call, while a value stored
// once in the constructor goes stale.
