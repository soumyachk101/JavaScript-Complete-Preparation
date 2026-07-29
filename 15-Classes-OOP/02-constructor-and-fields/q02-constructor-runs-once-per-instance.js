/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q02
   ============================================================= */

// ---- QUESTION ----
// How many times does the constructor run when you create three instances?

// ---- EXPLANATION ----
// The constructor runs exactly once per new call, never more and never less.
// Each run builds a separate object, so the three instances hold three
// independent sets of values.
// The trap is assuming the class itself stores the data -> the class is only the
// blueprint, the instances hold the data.

// ---- CODE ----
class CounterBadge {
  constructor(ownerName) {
    CounterBadge.timesConstructed = (CounterBadge.timesConstructed || 0) + 1;
    this.ownerName = ownerName;
    this.badgeNumber = CounterBadge.timesConstructed;
  }
}

const firstBadge = new CounterBadge("Soumya");
const secondBadge = new CounterBadge("Riya");
const thirdBadge = new CounterBadge("Arjun");

console.log("first badge number:", firstBadge.badgeNumber);
console.log("second badge number:", secondBadge.badgeNumber);
console.log("third badge number:", thirdBadge.badgeNumber);
console.log("constructor ran this many times:", CounterBadge.timesConstructed);
console.log("are the first two the same object?", firstBadge === secondBadge);

// ---- OUTPUT ----
// first badge number: 1
// second badge number: 2
// third badge number: 3
// constructor ran this many times: 3
// are the first two the same object? false

// ---- ANSWER ----
// One constructor run per new call, each producing a separate independent object.
