/* =============================================================
   06-Functions / 05-this-keyword / Q01
   ============================================================= */

// ---- QUESTION ----
// What does `this` refer to when a function is called as a method of an object?

// ---- EXPLANATION ----
// `this` doesn't depend on where the function was WRITTEN, it depends on where
// it was CALLED from. Whatever object is to the left of the dot becomes `this`.
// So calling userProfile.showName() makes this === userProfile.
// Beginners think this always means "its own object", but changing the call site changes this too.

// ---- CODE ----
const userProfile = {
  userName: "Soumya",
  showName: function () {
    console.log("this.userName =", this.userName);
    console.log("this === userProfile ->", this === userProfile);
  },
};

userProfile.showName();

// ---- OUTPUT ----
// this.userName = Soumya
// this === userProfile -> true

// ---- ANSWER ----
// When called as a method, `this` is the object to the left of the dot.
