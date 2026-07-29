/* =============================================================
   07-Arrays / 01-array-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// Show that arrayName[-1] does NOT return the last element in JavaScript the way
// it does in Python, and explain what -1 actually becomes.

// ---- EXPLANATION ----
// In Python, list[-1] means the last element, but this doesn't work in JavaScript.
// This is because an array is an object, and object keys are always strings - so -1 becomes
// a normal property named "-1", not an index.
// Reading it the first time gives you undefined; you can also set it,
// but even then the length doesn't increase - proof that it isn't being counted as an index.
// Trap: students coming from Python get stuck on this the most.

// ---- CODE ----
const temperatureLog = [30, 32, 29];

console.log("temperatureLog[-1] ->", temperatureLog[-1]);

temperatureLog[-1] = 999;
console.log("after setting -1 ->", temperatureLog[-1]);
console.log("length after setting -1 ->", temperatureLog.length);
console.log("array printed ->", temperatureLog);
console.log("keys of array ->", Object.keys(temperatureLog));

// ---- OUTPUT ----
// temperatureLog[-1] -> undefined
// after setting -1 -> 999
// length after setting -1 -> 3
// array printed -> [ 30, 32, 29, '-1': 999 ]
// keys of array -> [ '0', '1', '2', '-1' ]

// ---- ANSWER ----
// In JS, array[-1] is not the last element, it's a normal property named "-1".
// Even setting it does not increase the length.
