/* =============================================================
   06-Functions / 01-function-basics / Q24
   ============================================================= */

"use strict";

// ---- QUESTION ----
// How does calling a function with new differ from calling it normally?

// ---- EXPLANATION ----
// Calling with `new` makes JavaScript create a new empty object, sets that object as
// `this`, and automatically returns that object at the end.
// Nothing like this happens on a normal call - in strict mode, `this` stays undefined.
// So calling a constructor-style function without `new` throws a TypeError right at the
// `this.userName = ...` line; without strict mode, it would silently corrupt the global
// object - which is an even worse silent bug.
// Convention: constructor names are capitalized, like UserProfile.

// ---- CODE ----
function UserProfile(userName, userCity) {
  this.userName = userName;
  this.userCity = userCity;
}

const firstUser = new UserProfile("Soumya", "Kolkata");
console.log("with new ->", firstUser);
console.log("instanceof ->", firstUser instanceof UserProfile);

try {
  UserProfile("Rahul", "Delhi");
} catch (caughtError) {
  console.log("without new ->", caughtError.message);
}

const orderDetails = {
  itemName: "keyboard",
  describe: function () {
    return "item: " + this.itemName;
  },
};

console.log("method call ->", orderDetails.describe());

const detachedDescribe = orderDetails.describe;
try {
  console.log(detachedDescribe());
} catch (caughtError) {
  console.log("this got lost ->", caughtError.message);
}

// ---- OUTPUT ----
// with new -> UserProfile { userName: 'Soumya', userCity: 'Kolkata' }
// instanceof -> true
// without new -> Cannot set properties of undefined (setting 'userName')
// method call -> item: keyboard
// this got lost -> Cannot read properties of undefined (reading 'itemName')

// ---- ANSWER ----
// `new` creates and returns a new object; a normal call has no `this`, so it throws an error.
