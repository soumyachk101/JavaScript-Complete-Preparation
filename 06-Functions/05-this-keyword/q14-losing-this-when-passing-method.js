/* =============================================================
   06-Functions / 05-this-keyword / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens when you store a class method in a variable and call it directly?

// ---- EXPLANATION ----
// Storing a method in a variable only copies the function, losing its connection to the object.
// At the call site there's no dot anymore, so this is undefined (class strict mode).
// This bug is very common when passing a method as a callback.
// Solution: bind it, or wrap it with an arrow.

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
  console.log("error caught ->", caughtError.message);
}

// ---- OUTPUT ----
// this.userName = Soumya
// error caught -> Cannot read properties of undefined (reading 'userName')

// ---- ANSWER ----
// Detaching a method breaks the link with the object, so this becomes undefined.
