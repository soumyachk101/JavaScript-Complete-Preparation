/* =============================================================
   12-ES6-Features / 04-destructuring / Q01
   ============================================================= */

// ---- QUESTION ----
// How does array destructuring improve on pulling values out of an array one
// index at a time?

// ---- EXPLANATION ----
// Array destructuring lets you name several elements in a single statement, and
// the bindings are matched to positions from left to right.
// ES6 added it because index access repeated the array name on every line and
// left the meaning of each slot buried in a number.
// Destructuring only reads: the source array is never modified.
// The trap is that matching is purely positional, so swapping two names in the
// pattern silently gives you the wrong values with no error.

// ---- CODE ----
const cityRecord = [22.57, 88.36, "Kolkata"];

// old way - index access
const oldLatitude = cityRecord[0];
const oldLongitude = cityRecord[1];
const oldCityName = cityRecord[2];
console.log("old way:", oldLatitude, oldLongitude, oldCityName);

// new way - array destructuring
const [latitude, longitude, cityName] = cityRecord;
console.log("new way:", latitude, longitude, cityName);

console.log("same values:", latitude === oldLatitude && cityName === oldCityName);
console.log("source array untouched:", cityRecord.length, cityRecord[0]);

// fewer names than elements is allowed - extras are simply ignored
const [onlyLatitude] = cityRecord;
console.log("only the first element:", onlyLatitude);

// ---- OUTPUT ----
// old way: 22.57 88.36 Kolkata
// new way: 22.57 88.36 Kolkata
// same values: true
// source array untouched: 3 22.57
// only the first element: 22.57

// ---- ANSWER ----
// Array destructuring binds several array positions to names in one statement
// instead of repeating arrayName[index], but the match is positional only.
