/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q14
   ============================================================= */

// ---- QUESTION ----
// How can you prove that two instances really use the exact same method function?

// ---- EXPLANATION ----
// Compare the methods with `===`. Functions are objects, so this compares identity,
// not source text.
// For prototype methods the comparison is true, because both instances resolve the
// same property on the same prototype object.
// For an arrow-function class field it is false, since a fresh function is created
// per instance.
// The trap is comparing `instance.method` after binding -> `bind` returns a NEW
// function, so the identity check fails even for shared methods.

// ---- CODE ----
class Stopwatch {
  constructor(label) {
    this.label = label;
  }

  start() {
    return this.label + " started";
  }

  reset = () => {
    return this.label + " reset";
  };
}

const raceTimer = new Stopwatch("race");
const lapTimer = new Stopwatch("lap");

console.log("prototype method shared:", raceTimer.start === lapTimer.start);
console.log("field arrow function shared:", raceTimer.reset === lapTimer.reset);
console.log("both resolve to the prototype property:", raceTimer.start === Stopwatch.prototype.start);
console.log("bind makes a new function:", raceTimer.start.bind(raceTimer) === raceTimer.start);
console.log("behaviour is still per instance:", raceTimer.start(), "/", lapTimer.start());

// ---- OUTPUT ----

// ---- ANSWER ----
// Identity comparison with === shows prototype methods are one shared function,
// while per-instance fields are separate function objects.
