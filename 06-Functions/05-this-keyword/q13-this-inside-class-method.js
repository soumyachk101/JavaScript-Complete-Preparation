/* =============================================================
   06-Functions / 05-this-keyword / Q13
   ============================================================= */

// ---- QUESTION ----
// What does `this` refer to inside a class method called on an instance?

// ---- EXPLANATION ----
// A class method is actually an object method too, so calling instance.method() makes this that instance.
// In the constructor, this.property = value sets the instance's data.
// All code in a class automatically runs in strict mode - this will matter later when a method is detached.

// ---- CODE ----
class UserProfile {
  constructor(userName) {
    this.userName = userName;
  }

  showName() {
    console.log("inside class method, this.userName =", this.userName);
  }
}

const soumyaProfile = new UserProfile("Soumya");
soumyaProfile.showName();
console.log("this is the instance itself ->", soumyaProfile.userName);

// ---- OUTPUT ----
// inside class method, this.userName = Soumya
// this is the instance itself -> Soumya

// ---- ANSWER ----
// In a class method, `this` is the instance the method was called on.
