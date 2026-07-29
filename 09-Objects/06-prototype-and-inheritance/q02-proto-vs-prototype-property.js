/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the difference between __proto__ and .prototype?

// ---- EXPLANATION ----
// __proto__ is a link that EVERY object has; it points to the object it inherits from.
// .prototype is a plain property that only FUNCTIONS have; it holds the object that
// will become the __proto__ of every instance created with `new` from that function.
// So .prototype is the blueprint side and __proto__ is the instance side of the same link.
// Common trap: reading someInstance.prototype gives undefined, because instances do
// not carry a .prototype property at all.

// ---- CODE ----
function UserProfile(userName) {
  this.userName = userName;
}

const firstUser = new UserProfile("nadia");

console.log("functions have .prototype:", typeof UserProfile.prototype);
console.log("instances have no .prototype:", firstUser.prototype);
console.log("instance link points to the function prototype:", Object.getPrototypeOf(firstUser) === UserProfile.prototype);
console.log("same check using __proto__:", firstUser.__proto__ === UserProfile.prototype);
console.log("the function prototype knows its owner:", UserProfile.prototype.constructor === UserProfile);

// ---- OUTPUT ----
// functions have .prototype: object
// instances have no .prototype: undefined
// instance link points to the function prototype: true
// same check using __proto__: true
// the function prototype knows its owner: true

// ---- ANSWER ----
// __proto__ is the inheritance link on an object; .prototype is a property on a
// function that supplies that link to objects built with `new`.
