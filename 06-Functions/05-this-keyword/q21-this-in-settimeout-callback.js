/* =============================================================
   06-Functions / 05-this-keyword / Q21
   ============================================================= */

// ---- QUESTION ----
// What is `this` inside a setTimeout callback, and how does an arrow function change it?

// ---- EXPLANATION ----
// The timer system itself calls setTimeout's callback, not your object.
// So in a normal function callback, this isn't the outer object (in Node it's
// a Timeout object) and this.boxName comes back undefined.
// An arrow function borrows this from the outer method, so it gets the correct value.
// Remember: sync lines run first.

// ---- CODE ----
const timerBox = {
  boxName: "Soumya box",
  startWithNormalCallback: function () {
    setTimeout(function () {
      console.log("inside normal callback, this.boxName =", this.boxName);
    }, 0);
  },
  startWithArrowCallback: function () {
    setTimeout(() => {
      console.log("inside arrow callback, this.boxName =", this.boxName);
    }, 0);
  },
};

timerBox.startWithNormalCallback();
timerBox.startWithArrowCallback();
console.log("sync lines run first");

// ---- OUTPUT ----
// sync lines run first
// inside normal callback, this.boxName = undefined
// inside arrow callback, this.boxName = Soumya box

// ---- ANSWER ----
// In setTimeout, a normal callback loses this, an arrow callback keeps the outer this.
