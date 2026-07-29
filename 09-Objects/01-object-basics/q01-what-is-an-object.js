/* =============================================================
   09-Objects / 01-object-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is an object in JavaScript, and how is it different from an array?

// ---- EXPLANATION ----
// An object is a collection of key-value pairs. In an array we access data
// by position (index), in an object we access it by name (key).
// When something has many distinct properties (name, age, city), an
// object's keys are much better than remembering array indexes.
// typeof object -> "object", and an object's keys are stored as strings.

// ---- CODE ----
const userProfile = {
  fullName: "Soumya Chakraborty",
  age: 21,
  city: "Kolkata",
};

console.log("whole object =", userProfile);
console.log("typeof userProfile =", typeof userProfile);
console.log("accessing name =", userProfile.fullName);
console.log("number of properties =", Object.keys(userProfile).length);

// ---- OUTPUT ----
// whole object = { fullName: 'Soumya Chakraborty', age: 21, city: 'Kolkata' }
// typeof userProfile = object
// accessing name = Soumya Chakraborty
// number of properties = 3

// ---- ANSWER ----
// An object = a collection of key-value pairs; an array is accessed by index, an object by key.
