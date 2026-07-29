/* =============================================================
   06-Functions / 05-this-keyword / Q15
   ============================================================= */

// ---- QUESTION ----
// How does `bind` fix a method that has lost its `this`?

// ---- EXPLANATION ----
// bind() doesn't call the function, it returns a NEW function whose this is permanently fixed.
// So wherever that bound function is passed, this will stay correct.
// Remember, bind creates a new function - it doesn't change the original.

// ---- CODE ----
class UserProfile {
  constructor(userName) {
    this.userName = userName;
  }

  showName() {
    console.log("this.userName =", this.userName);
  }
}

const soumyaProfile = new UserProfile("Soumya");

const boundShowName = soumyaProfile.showName.bind(soumyaProfile);
boundShowName();

const callbackRunner = function (callbackFunction) {
  callbackFunction();
};
callbackRunner(boundShowName);

console.log("bind gives a new function ->", boundShowName !== soumyaProfile.showName);

// ---- OUTPUT ----
// this.userName = Soumya
// this.userName = Soumya
// bind gives a new function -> true

// ---- ANSWER ----
// bind() returns a new function with this fixed, so it also works as a callback.
