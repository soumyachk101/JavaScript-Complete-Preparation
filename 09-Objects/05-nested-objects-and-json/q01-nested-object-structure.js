/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a nested object and how do you read a value deep inside it?

// ---- EXPLANATION ----
// A property value can itself be an object, so objects can hold objects
// to any depth. Reading a deep value just means chaining dots one level
// at a time: userProfile.address.city walks two levels down.
// Real-world use: almost every API response is shaped like this.
// The common trap: each dot needs the level above it to exist, so one
// missing middle level breaks the whole chain.

// ---- CODE ----
const userProfile = {
  fullName: "Soumya Chakraborty",
  address: {
    city: "Kolkata",
    pinCode: "700001",
    geo: { latitude: 22.57, longitude: 88.36 },
  },
};

console.log("top level name =", userProfile.fullName);
console.log("one level deep city =", userProfile.address.city);
console.log("two levels deep latitude =", userProfile.address.geo.latitude);

const geoLevel = userProfile.address.geo;
console.log("a nested object is a normal object =", typeof geoLevel);
console.log("its keys are ->", Object.keys(geoLevel));

// ---- OUTPUT ----
// top level name = Soumya Chakraborty
// one level deep city = Kolkata
// two levels deep latitude = 22.57
// a nested object is a normal object = object
// its keys are -> [ 'latitude', 'longitude' ]

// ---- ANSWER ----
// A nested object is an object stored as a property value; you read it by
// chaining dots level by level, e.g. userProfile.address.geo.latitude.
