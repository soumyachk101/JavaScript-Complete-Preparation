/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q17
   ============================================================= */

// ---- QUESTION ----
// Is JavaScript pass by value or pass by reference?

// ---- EXPLANATION ----
// Always pass by value - but for objects the value being passed IS a
// reference. So the function gets its own copy of the address, pointing at the
// same object.
// That is why mutating properties is visible to the caller while reassigning
// the parameter is not. The precise name for this is "call by sharing".

// ---- CODE ----
function changeNumber(numberValue) {
  numberValue = 999;
  return numberValue;
}

function changeObject(objectValue) {
  objectValue.score = 999;                 // shared object, visible outside
  objectValue = { score: 0 };              // local address only
  return objectValue;
}

let originalNumber = 10;
const returnedNumber = changeNumber(originalNumber);
console.log("number outside:", originalNumber, "| returned:", returnedNumber);

const originalObject = { score: 10 };
const returnedObject = changeObject(originalObject);
console.log("object outside:", originalObject.score, "| returned:", returnedObject.score);

// ---- OUTPUT ----
// number outside: 10 | returned: 999
// object outside: 999 | returned: 0

// ---- ANSWER ----
// Always by value, but for objects that value is a reference - so mutations
// escape and reassignments do not.
