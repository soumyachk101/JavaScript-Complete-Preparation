/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you correctly use an instance method as the test inside Array.find()?

// ---- EXPLANATION ----
// find() calls its callback plainly, so `list.find(instance.method)` loses
// `this` exactly like map() and setTimeout did earlier in this folder.
// Wrapping it as `list.find((item) => instance.matches(item))` keeps the
// instance reference alive through the closure, so the real method call still
// has its receiver.
// This is the same recurring fix, applied to yet another array method, to
// show the rule is general rather than tied to one API.

// ---- CODE ----
class RangeChecker {
  constructor(minimumValue, maximumValue) {
    this.minimumValue = minimumValue;
    this.maximumValue = maximumValue;
  }

  isInRange(candidateValue) {
    return candidateValue >= this.minimumValue && candidateValue <= this.maximumValue;
  }
}

const workingHoursChecker = new RangeChecker(9, 17);
const hoursToCheck = [6, 11, 14, 20];

const firstMatch = hoursToCheck.find((hour) => workingHoursChecker.isInRange(hour));
console.log("first hour inside working hours:", firstMatch);

const allMatches = hoursToCheck.filter((hour) => workingHoursChecker.isInRange(hour));
console.log("all hours inside working hours:", allMatches);

try {
  hoursToCheck.find(workingHoursChecker.isInRange);
} catch (error) {
  console.log("passing the bare method to find() throws:", error.constructor.name);
}

// ---- OUTPUT ----
// first hour inside working hours: 11
// all hours inside working hours: [ 11, 14 ]
// passing the bare method to find() throws: TypeError

// ---- ANSWER ----
// Array methods like find() and filter() call the callback plainly, so wrap
// an instance method in an arrow to keep its `this` pointed at the instance.
