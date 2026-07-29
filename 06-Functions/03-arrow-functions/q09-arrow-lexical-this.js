/* =============================================================
   06-Functions / 03-arrow-functions / Q09
   ============================================================= */

// ---- QUESTION ----
// What does it mean that an arrow function has no `this` of its own and uses lexical `this` instead?

// ---- EXPLANATION ----
// A normal function creates its own `this` when called, which depends on who calls it.
// An arrow function does NOT create its own `this` -- it takes `this` from the
// scope where it was written.
// This means even call/apply/bind cannot change an arrow function's `this`.
// Common bug: someone thinks `arrowFn.call(userObject)` will set this, but
// nothing happens and undefined properties appear. A normal function should be used in such cases.

// ---- CODE ----
const profileData = { userName: "Soumya" };

function normalShow() {
  console.log("normal function this.userName:", this.userName);
}
const arrowShow = () => {
  console.log("arrow function this.userName:", this.userName);
};

normalShow.call(profileData);
arrowShow.call(profileData);

const boundArrow = arrowShow.bind(profileData);
boundArrow();

console.log("module level this is:", this);

// ---- OUTPUT ----
// normal function this.userName: Soumya
// arrow function this.userName: undefined
// arrow function this.userName: undefined
// module level this is: {}

// ---- ANSWER ----
// An arrow function has no own `this`, it takes `this` from the outer scope.
// So call/apply/bind cannot change an arrow's `this`.
