/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q09
   ============================================================= */

// ---- QUESTION ----
// Write a function that receives one array argument but names its parts
// directly in the parameter list instead of indexing inside the body.

// ---- EXPLANATION ----
// A function parameter can be a destructuring pattern, so the unpacking happens
// at call time and the body starts with meaningful names already in place.
// Defaults and rest work here exactly as they do in a normal pattern.
// The function still receives ONE argument - the pattern is not extra parameters.
// Trap: calling it with no argument at all throws, because undefined cannot be
// unpacked; give the whole parameter a default like = [] to make the call safe.

// ---- CODE ----
function describeCoordinate([xPosition, yPosition, zPosition = 0]) {
  return "x=" + xPosition + " y=" + yPosition + " z=" + zPosition;
}

console.log("Step 1 -", describeCoordinate([4, 7]));
console.log("Step 1 -", describeCoordinate([4, 7, 9]));

// Rest works in a parameter pattern too
function summarizeGuestList([hostName, ...otherGuests]) {
  return hostName + " is hosting " + otherGuests.length + " guest(s): " + otherGuests.join(", ");
}
console.log("Step 2 -", summarizeGuestList(["Rumi", "Ayan", "Meher"]));

// It is still a single argument
console.log("Step 3 - declared parameter count:", describeCoordinate.length);

// Calling with nothing throws, because undefined cannot be destructured
try {
  console.log(describeCoordinate());
} catch (err) {
  console.log("Step 4 - caught error:", err.message);
}

// A default on the whole parameter makes it safe
function describeSafely([widthValue = 1, heightValue = 1] = []) {
  return "width=" + widthValue + " height=" + heightValue;
}
console.log("Step 5 -", describeSafely([8, 3]));
console.log("Step 5 -", describeSafely());

// ---- OUTPUT ----
// Step 1 - x=4 y=7 z=0
// Step 1 - x=4 y=7 z=9
// Step 2 - Rumi is hosting 2 guest(s): Ayan, Meher
// Step 3 - declared parameter count: 1
// Step 4 - caught error: undefined is not iterable (cannot read property Symbol(Symbol.iterator))
// Step 5 - width=8 height=3
// Step 5 - width=1 height=1

// ---- ANSWER ----
// A parameter can be an array pattern, so the caller passes one array and the
// body gets named parts. Default the whole parameter to [] so a bare call is safe.
