/* =============================================================
   09-Objects / 08-practice-problems / Q27
   ============================================================= */

// ---- QUESTION ----
// Write an immutability check: freeze an object, then prove what can and cannot be changed.

// ---- EXPLANATION ----
// Object.freeze blocks adding, changing, and deleting own properties, and
// Object.isFrozen reports the state.
// The trap is silence: in non-strict code an assignment to a frozen object
// fails without any error, so the bug hides. In strict mode (or an ES module)
// the same assignment throws a TypeError.
// Freezing is shallow, so a nested object inside a frozen object is still open.

// ---- CODE ----
"use strict";

const appConfig = Object.freeze({
  appName: "Course App",
  limits: { maxUsers: 10 },
});

console.log("is frozen =", Object.isFrozen(appConfig));

try {
  appConfig.appName = "Changed";
} catch (caughtError) {
  console.log("caught on write =", caughtError.message);
}

try {
  delete appConfig.appName;
} catch (caughtError) {
  console.log("caught on delete =", caughtError.message);
}

appConfig.limits.maxUsers = 999;

console.log("appName after failed write =", appConfig.appName);
console.log("nested value changed anyway =", appConfig.limits.maxUsers);
console.log("nested object frozen? =", Object.isFrozen(appConfig.limits));

// ---- OUTPUT ----
// is frozen = true
// caught on write = Cannot assign to read only property 'appName' of object '#<Object>'
// caught on delete = Cannot delete property 'appName' of #<Object>
// appName after failed write = Course App
// nested value changed anyway = 999
// nested object frozen? = false

// ---- ANSWER ----
// Object.freeze blocks own-property writes (throwing in strict mode) but is shallow, so nested objects stay mutable.
