/* =============================================================
   06-Functions / 05-this-keyword / Q10
   ============================================================= */

// ---- QUESTION ----
// Why should you not use an arrow function as an object method that needs `this`?

// ---- EXPLANATION ----
// An object literal doesn't create a new this-scope.
// So an arrow method written inside an object gets the module-level this, not the object itself.
// As a result, this.userName comes back as undefined.
// Always use a normal function or shorthand syntax for methods.

// ---- CODE ----
const userProfile = {
  userName: "Soumya",
  showWithArrow: () => {
    console.log("inside arrow method, this.userName =", this.userName);
  },
  showWithNormal: function () {
    console.log("inside normal method, this.userName =", this.userName);
  },
};

userProfile.showWithArrow();
userProfile.showWithNormal();

// ---- OUTPUT ----
// inside arrow method, this.userName = undefined
// inside normal method, this.userName = Soumya

// ---- ANSWER ----
// An arrow method doesn't get the object as this, so a normal function is right for methods.
