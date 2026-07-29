/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q11
   ============================================================= */

// ---- QUESTION ----
// What does Object.setPrototypeOf do and why is it discouraged in hot code?

// ---- EXPLANATION ----
// Object.setPrototypeOf(target, newProto) rewires an existing object's inheritance
// link so it starts resolving missing properties from a different parent.
// It works, but engines optimise objects by their fixed shape, and changing the
// prototype after creation invalidates those optimisations for that object.
// Common trap: use Object.create at construction time when you can; reach for
// setPrototypeOf only for repair work on objects you did not create.

// ---- CODE ----
const guestPermissions = { canRead: true, describeRole() { return "guest"; } };
const adminPermissions = { canRead: true, canDelete: true, describeRole() { return "admin"; } };

const currentSession = Object.create(guestPermissions);
currentSession.userName = "priya";

console.log("role before rewire:", currentSession.describeRole());
console.log("canDelete before rewire:", currentSession.canDelete);

Object.setPrototypeOf(currentSession, adminPermissions);

console.log("role after rewire:", currentSession.describeRole());
console.log("canDelete after rewire:", currentSession.canDelete);
console.log("own keys are untouched:", Object.getOwnPropertyNames(currentSession));
console.log("prototype is adminPermissions:", Object.getPrototypeOf(currentSession) === adminPermissions);

// ---- OUTPUT ----
// role before rewire: guest
// canDelete before rewire: undefined
// role after rewire: admin
// canDelete after rewire: true
// own keys are untouched: [ 'userName' ]
// prototype is adminPermissions: true

// ---- ANSWER ----
// Object.setPrototypeOf changes an object's prototype link after creation; it is
// correct but slow, so prefer Object.create or a class when building the object.
