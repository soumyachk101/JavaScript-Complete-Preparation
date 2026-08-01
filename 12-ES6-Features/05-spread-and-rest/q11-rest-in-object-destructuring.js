/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q11
   ============================================================= */

// ---- QUESTION ----
// How does rest work in object destructuring, e.g.
// const { id, ...otherFields } = someObject;?

// ---- EXPLANATION ----
// Object destructuring can pull out named properties and collect every
// remaining own enumerable property into a new plain object with rest -
// unlike array rest, order in the source object does not matter here, only
// which keys were already named. This is the common way to split an id (or
// any field you want to treat specially) away from "the rest of the object".

// ---- CODE ----
const userProfile = { id: 1, name: "Alice", email: "alice@example.com", age: 30 };

const { id, ...otherFields } = userProfile;

console.log("id         :", id);
console.log("otherFields:", otherFields);
console.log("'id' in otherFields?", "id" in otherFields);
console.log("userProfile untouched?", Object.keys(userProfile).length === 4);

// ---- OUTPUT ----
// id         : 1
// otherFields: { name: 'Alice', email: 'alice@example.com', age: 30 }
// 'id' in otherFields? false
// userProfile untouched? true

// ---- ANSWER ----
// const { id, ...otherFields } = someObject pulls out id by name and gathers
// every other own property into a fresh object called otherFields.
