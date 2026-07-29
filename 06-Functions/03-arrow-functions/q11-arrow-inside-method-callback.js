/* =============================================================
   06-Functions / 03-arrow-functions / Q11
   ============================================================= */

// ---- QUESTION ----
// Why does an arrow function work perfectly as a callback inside a normal object method (for example inside forEach or setTimeout)?

// ---- EXPLANATION ----
// The method itself is a normal function, so when called, `this` correctly becomes that object.
// The arrow callback inside that method doesn't create its own `this`, it uses the method's `this`.
// This is why, inside forEach or setTimeout, the object's property is accessed correctly.
// Common bug: using the `function` keyword in the callback loses `this` (it
// becomes undefined or global) -- in the old days, `const self = this;` or
// `.bind(this)` was needed, now an arrow handles this for you.

// ---- CODE ----
const studyTeam = {
  teamName: "Blue Tigers",
  memberList: ["Soumya", "Rahul"],
  listWithArrow() {
    this.memberList.forEach((memberName) => {
      console.log("arrow callback:", this.teamName, "->", memberName);
    });
  },
  listWithNormal() {
    this.memberList.forEach(function (memberName) {
      console.log("normal callback:", this && this.teamName, "->", memberName);
    });
  },
  delayedGreet() {
    setTimeout(() => {
      console.log("setTimeout arrow sees teamName:", this.teamName);
    }, 0);
  },
};

studyTeam.listWithArrow();
studyTeam.listWithNormal();
studyTeam.delayedGreet();
console.log("sync code finished");

// ---- OUTPUT ----
// arrow callback: Blue Tigers -> Soumya
// arrow callback: Blue Tigers -> Rahul
// normal callback: undefined -> Soumya
// normal callback: undefined -> Rahul
// sync code finished
// setTimeout arrow sees teamName: Blue Tigers

// ---- ANSWER ----
// Inside a normal method, an arrow callback gets the outer `this`, so object properties come back correct.
// That's why arrow functions are the best choice for forEach/setTimeout callbacks.
