/* =============================================================
   06-Functions / 05-this-keyword / Q15
   ============================================================= */

// ---- QUESTION ----
// How does `bind` fix a method that has lost its `this`?

// ---- BEKKHA (Bangla) ----
// bind() function-ta call kore na, ekta NOTUN function ferot dey jar this
// permanently fix kora. Tai sei bound function jekhane-i pass koro, this thik-i
// thakbe. Mone rakhte hobe bind ekta notun function banay - purono ta bodlay na.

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

console.log("bind notun function dey ->", boundShowName !== soumyaProfile.showName);

// ---- OUTPUT ----
// this.userName = Soumya
// this.userName = Soumya
// bind notun function dey -> true

// ---- UTTOR (short answer) ----
// bind() this fix kora ekta notun function ferot dey, tai callback-e-o kaaj kore.
