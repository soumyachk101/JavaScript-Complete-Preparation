/* =============================================================
   03-Operators / 04-logical-and-others / Q03
   ============================================================= */

// ---- QUESTION ----
// What is the guard pattern with && and where does it break down?

// ---- EXPLANATION ----
// "object && object.property" checks the object first and only reads the
// property when the check passes, avoiding a TypeError on null or undefined.
// The same shape is used to run a callback only when it exists:
// "callback && callback()".
// The weakness is that the guard returns the FALSY OPERAND, not a boolean - so
// an empty array guarded this way returns 0, which React would render as "0".
// Optional chaining ?. is the modern replacement for the property case.

// ---- CODE ----
const configuredUser = { profile: { displayName: "Ada" } };
const missingUser = null;

console.log("guarded read (present):", configuredUser && configuredUser.profile.displayName);
console.log("guarded read (missing):", missingUser && missingUser.profile.displayName);

// Without the guard it throws.
try {
  console.log(missingUser.profile.displayName);
} catch (error) {
  console.log("caught:", error.name + ":", error.message);
}

// Optional callback.
function saveRecord(recordName, onComplete) {
  console.log("saved", recordName);
  onComplete && onComplete(recordName);
}
saveRecord("invoice-1", (name) => console.log("  -> callback ran for", name));
saveRecord("invoice-2");

// The leak: the falsy operand is returned, not false.
const emptyList = [];
console.log("length guard returns:", emptyList.length && "has items");
console.log("as a boolean        :", Boolean(emptyList.length && "has items"));
console.log("better              :", emptyList.length > 0 ? "has items" : "empty");

// Modern replacement for the property case.
console.log("optional chaining   :", missingUser?.profile?.displayName ?? "no user");

// ---- OUTPUT ----
// guarded read (present): Ada
// guarded read (missing): null
// caught: TypeError: Cannot read properties of null (reading 'profile')
// saved invoice-1
//   -> callback ran for invoice-1
// saved invoice-2
// length guard returns: 0
// as a boolean        : false
// better              : empty
// optional chaining   : no user

// ---- ANSWER ----
// "value && value.field" avoids a crash by short-circuiting, but it returns the
// falsy operand - prefer ?. and an explicit comparison.
