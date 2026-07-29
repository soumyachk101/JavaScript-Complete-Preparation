/* =============================================================
   09-Objects / 08-practice-problems / Q28
   ============================================================= */

// ---- QUESTION ----
// Write a deepFreeze function that freezes an object and everything nested inside it.

// ---- EXPLANATION ----
// Freeze the object, then walk its values and recurse into every nested object
// so no level is left writable.
// The trap is recursing into null — typeof null is "object" and Object.freeze
// would be called on it needlessly, so filter it out.
// Freeze the outer object last or first, but always recurse before assuming
// the whole structure is locked.

// ---- CODE ----
"use strict";

function deepFreeze(targetObject) {
  for (const currentValue of Object.values(targetObject)) {
    if (typeof currentValue === "object" && currentValue !== null && !Object.isFrozen(currentValue)) {
      deepFreeze(currentValue);
    }
  }
  return Object.freeze(targetObject);
}

const appConfig = deepFreeze({
  appName: "Course App",
  limits: { maxUsers: 10, quotas: { storageMb: 500 } },
  allowedRoles: ["admin", "editor"],
});

console.log("outer frozen =", Object.isFrozen(appConfig));
console.log("nested frozen =", Object.isFrozen(appConfig.limits));
console.log("deeply nested frozen =", Object.isFrozen(appConfig.limits.quotas));
console.log("array frozen =", Object.isFrozen(appConfig.allowedRoles));

try {
  appConfig.limits.quotas.storageMb = 9999;
} catch (caughtError) {
  console.log("caught deep write =", caughtError.message);
}
console.log("storageMb unchanged =", appConfig.limits.quotas.storageMb);

try {
  appConfig.allowedRoles.push("viewer");
} catch (caughtError) {
  console.log("caught array push =", caughtError.message);
}
console.log("roles unchanged =", appConfig.allowedRoles);

// ---- OUTPUT ----
// outer frozen = true
// nested frozen = true
// deeply nested frozen = true
// array frozen = true
// caught deep write = Cannot assign to read only property 'storageMb' of object '#<Object>'
// storageMb unchanged = 500
// caught array push = Cannot add property 2, object is not extensible
// roles unchanged = [ 'admin', 'editor' ]

// ---- ANSWER ----
// Recurse into every non-null object value, freezing as you go, so the whole tree becomes immutable.
