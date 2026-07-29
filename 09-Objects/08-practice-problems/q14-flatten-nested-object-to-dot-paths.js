/* =============================================================
   09-Objects / 08-practice-problems / Q14
   ============================================================= */

// ---- QUESTION ----
// Write a function that flattens a nested object into a flat object with dot-path keys.

// ---- EXPLANATION ----
// Recurse through the object, carrying the path built so far; when a value is
// a plain object, go deeper, otherwise store it under the joined path.
// The trap is treating null and arrays as objects to recurse into — typeof
// null is "object", and recursing into an array gives keys like "tags.0".
// Flat dot paths are how config libraries and form libraries address fields.

// ---- CODE ----
function flattenObject(sourceObject, pathPrefix = "") {
  const flatResult = {};
  for (const [currentKey, currentValue] of Object.entries(sourceObject)) {
    const fullPath = pathPrefix ? pathPrefix + "." + currentKey : currentKey;
    const isNestedObject =
      typeof currentValue === "object" && currentValue !== null && !Array.isArray(currentValue);
    if (isNestedObject) {
      Object.assign(flatResult, flattenObject(currentValue, fullPath));
    } else {
      flatResult[fullPath] = currentValue;
    }
  }
  return flatResult;
}

const userProfile = {
  fullName: "Soumya",
  address: { city: "Kolkata", geo: { latitude: 22.57, longitude: 88.36 } },
  tags: ["student", "developer"],
};

const flattened = flattenObject(userProfile);
console.log("flat keys =", Object.keys(flattened));
console.log("nested city =", flattened["address.city"]);
console.log("nested latitude =", flattened["address.geo.latitude"]);
console.log("array kept whole =", flattened.tags);

// ---- OUTPUT ----
// flat keys = [
//   'fullName',
//   'address.city',
//   'address.geo.latitude',
//   'address.geo.longitude',
//   'tags'
// ]
// nested city = Kolkata
// nested latitude = 22.57
// array kept whole = [ 'student', 'developer' ]

// ---- ANSWER ----
// Recurse with a growing path prefix and store leaf values under the joined dot path; skip null and arrays.
