/* =============================================================
   09-Objects / 02-methods-and-this / Q17
   ============================================================= */

// ---- QUESTION ----
// How can a setter validate data before storing it?

// ---- BEKKHA (Bangla) ----
// Setter-er bhitor if-check bosiye kharap value reject kora jay.
// Asol data ekta alada "private-ish" key-te rakha hoy (jemon _age),
// ar bairer duniya sudhu age dekhe. Ei ke encapsulation bole.
// Mone rakho: setter-e nijer property-r naam-e-i assign korle infinite loop hoy.

// ---- CODE ----
const studentAge = {
  _ageValue: 0,
  get age() {
    return this._ageValue;
  },
  set age(newAge) {
    if (typeof newAge !== "number" || newAge < 0) {
      console.log("reject korlam:", newAge);
      return;
    }
    this._ageValue = newAge;
  },
};

studentAge.age = 21;
console.log("valid set =", studentAge.age);
studentAge.age = -5;
console.log("invalid-er por age ekhono =", studentAge.age);
studentAge.age = "kuri";
console.log("string-er por age ekhono =", studentAge.age);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Setter-e check bosiye kharap value block kora jay, asol data _key-te rakho.
