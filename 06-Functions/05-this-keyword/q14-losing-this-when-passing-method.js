/* =============================================================
   06-Functions / 05-this-keyword / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens when you store a class method in a variable and call it directly?

// ---- BEKKHA (Bangla) ----
// Method-ke variable-e rakhle sudhu function-ta copy hoy, object-er sathe connection
// hariye jay. Call-site-e ar kono dot nei, tai this undefined (class strict mode).
// Ei bug-ta khub common jokhon method-ke callback hishebe pass kora hoy.
// Solution: bind kora ba arrow diye wrap kora.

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
soumyaProfile.showName();

const detachedShowName = soumyaProfile.showName;
try {
  detachedShowName();
} catch (caughtError) {
  console.log("error dhora porlo ->", caughtError.message);
}

// ---- OUTPUT ----
// this.userName = Soumya
// error dhora porlo -> Cannot read properties of undefined (reading 'userName')

// ---- UTTOR (short answer) ----
// Method detach korle object-er link chhute jay, this undefined hoye jay.
