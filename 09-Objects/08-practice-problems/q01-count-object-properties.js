/* =============================================================
   09-Objects / 08-practice-problems / Q01
   ============================================================= */

// ---- QUESTION ----
// Write a function that counts how many own properties an object has.

// ---- EXPLANATION ----
// Object.keys() returns an array of the object's own enumerable string keys,
// so its length is the property count.
// The common trap is expecting objects to have a .length like arrays — they
// do not, and reading userProfile.length just gives undefined.
// Object.keys also skips inherited properties, which is usually what you want.

// ---- CODE ----
function countProperties(targetObject) {
  return Object.keys(targetObject).length;
}

const userProfile = { fullName: "Soumya", age: 21, city: "Kolkata" };
const emptyObject = {};

console.log("keys of userProfile =", Object.keys(userProfile));
console.log("count of userProfile =", countProperties(userProfile));
console.log("count of emptyObject =", countProperties(emptyObject));
console.log("userProfile.length =", userProfile.length);

// ---- OUTPUT ----
// keys of userProfile = [ 'fullName', 'age', 'city' ]
// count of userProfile = 3
// count of emptyObject = 0
// userProfile.length = undefined

// ---- ANSWER ----
// Object.keys(obj).length gives the number of own enumerable properties; objects have no .length.
