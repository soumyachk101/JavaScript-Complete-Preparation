/* =============================================================
   04-Conditionals / 05-switch-statement / Q19
   ============================================================= */

// ---- QUESTION ----
// When you switch on an object, does it compare the contents of the object or
// the reference?

// ---- EXPLANATION ----
// `object === object` means a reference comparison, it doesn't check the content inside.
// So two different objects with the exact same property never match.
// Only the exact same reference (same variable) will match a case.
// In practice, don't switch on an object itself, switch on one of its properties.

// ---- CODE ----
const activeUser = { userName: "rina" };
const clonedUser = { userName: "rina" };
console.log("activeUser === clonedUser ->", activeUser === clonedUser);

switch (clonedUser) {
  case activeUser:
    console.log("clonedUser matched (won't happen)");
    break;
  default:
    console.log("clonedUser didn't match -> different reference");
}

switch (activeUser) {
  case activeUser:
    console.log("same reference, so activeUser matched");
    break;
  default:
    console.log("no match");
}

// Practical way: switch on a property
switch (clonedUser.userName) {
  case "rina":
    console.log("switching on the property -> userName rina matched");
    break;
  default:
    console.log("userName didn't match");
}

// ---- OUTPUT ----
// activeUser === clonedUser -> false
// clonedUser didn't match -> different reference
// same reference, so activeUser matched
// switching on the property -> userName rina matched

// ---- ANSWER ----
// Switching on an object compares references, not content -> same data still doesn't match.
// Switch on one of the object's properties (string/number) instead.
