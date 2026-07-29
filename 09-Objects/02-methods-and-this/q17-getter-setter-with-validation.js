/* =============================================================
   09-Objects / 02-methods-and-this / Q17
   ============================================================= */

// ---- QUESTION ----
// How can a setter validate data before storing it?

// ---- EXPLANATION ----
// Putting an if-check inside a setter lets you reject bad values.
// The actual data is kept in a separate "private-ish" key (like _age), and
// the outside world only sees age. This is called encapsulation.
// Remember: assigning inside a setter to the same property name causes an infinite loop.

// ---- CODE ----
const studentAge = {
  _ageValue: 0,
  get age() {
    return this._ageValue;
  },
  set age(newAge) {
    if (typeof newAge !== "number" || newAge < 0) {
      console.log("rejected:", newAge);
      return;
    }
    this._ageValue = newAge;
  },
};

studentAge.age = 21;
console.log("valid set =", studentAge.age);
studentAge.age = -5;
console.log("age after invalid input is still =", studentAge.age);
studentAge.age = "twenty";
console.log("age after a string is still =", studentAge.age);

// ---- OUTPUT ----
// valid set = 21
// rejected: -5
// age after invalid input is still = 21
// rejected: twenty
// age after a string is still = 21

// ---- ANSWER ----
// Putting a check inside a setter blocks bad values; keep the real data in a _key.
