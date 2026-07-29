/* =============================================================
   06-Functions / 01-function-basics / Q24
   ============================================================= */

"use strict";

// ---- QUESTION ----
// How does calling a function with new differ from calling it normally?

// ---- BEKKHA (Bangla) ----
// `new` diye call korle JavaScript ekta notun khali object banay, sei object-ke
// `this` banay, ar sesh-e sei object automatic return kore dey.
// Normal call-e emon kichu hoy na - strict mode-e `this` undefined thake.
// Tai constructor-style function `new` chhara call korle `this.userName = ...`
// line-tai TypeError diye phate; strict mode chhara hole chupchap global
// noshto korto - sheta aro kharap silent bug.
// Convention: constructor-er naam boro haate, jemon UserProfile.

// ---- CODE ----
function UserProfile(userName, userCity) {
  this.userName = userName;
  this.userCity = userCity;
}

const firstUser = new UserProfile("Soumya", "Kolkata");
console.log("new diye ->", firstUser);
console.log("instanceof ->", firstUser instanceof UserProfile);

try {
  UserProfile("Rahul", "Delhi");
} catch (caughtError) {
  console.log("new chhara ->", caughtError.message);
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
  console.log("this hariye gelo ->", caughtError.message);
}

// ---- OUTPUT ----
// new diye -> UserProfile { userName: 'Soumya', userCity: 'Kolkata' }
// instanceof -> true
// new chhara -> Cannot set properties of undefined (setting 'userName')
// method call -> item: keyboard
// this hariye gelo -> Cannot read properties of undefined (reading 'itemName')

// ---- UTTOR (short answer) ----
// `new` notun object banay ar ferot dey; normal call-e `this` nei, tai error.
