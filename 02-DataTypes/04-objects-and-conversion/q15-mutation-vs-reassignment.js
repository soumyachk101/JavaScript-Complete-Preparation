/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q15
   ============================================================= */

// ---- QUESTION ----
// What is the difference between mutating an object and reassigning it inside
// a function?

// ---- EXPLANATION ----
// Mutating (obj.key = value) changes the object the caller is holding, so the
// change is visible outside.
// Reassigning (obj = {...}) only points the LOCAL parameter at a new object -
// the caller still holds the original.
// This one distinction explains most "why did my function not change anything"
// confusion.

// ---- CODE ----
function mutateUser(userObject) {
  userObject.city = "Delhi";                 // caller sees this
}

function reassignUser(userObject) {
  userObject = { city: "Mumbai" };           // caller does not see this
}

const currentUser = { name: "Soumya", city: "Kolkata" };

mutateUser(currentUser);
console.log("after mutate  :", currentUser.city);

reassignUser(currentUser);
console.log("after reassign:", currentUser.city);

// The safer style: return a new object
function withCity(userObject, newCity) {
  return { ...userObject, city: newCity };
}
const updatedUser = withCity(currentUser, "Chennai");
console.log("original stays:", currentUser.city, "| returned copy:", updatedUser.city);

// ---- OUTPUT ----
// after mutate  : Delhi
// after reassign: Delhi
// original stays: Delhi | returned copy: Chennai

// ---- ANSWER ----
// Mutation changes the caller's object; reassignment only repoints the local
// parameter. Prefer returning a new object.
