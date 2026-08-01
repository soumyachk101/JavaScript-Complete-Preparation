/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q04
   ============================================================= */

// ---- QUESTION ----
// What happens when you assign to a property of a frozen object in strict mode?

// ---- EXPLANATION ----
// Object.freeze makes every existing property non-writable and blocks new ones.
// In sloppy mode the assignment fails silently, which hides bugs for hours.
// In strict mode the same assignment throws a TypeError, so you find out at
// once. Modules and class bodies are always strict, so this is the normal case.
// Freeze is shallow: nested objects stay writable unless you freeze them too.

// ---- CODE ----
"use strict";

const appConfig = Object.freeze({
  retries: 3,
  endpoints: { api: "https://example.com" },
});

console.log("frozen?", Object.isFrozen(appConfig));

try {
  appConfig.retries = 10;
} catch (error) {
  console.log("assignment threw:", error.name);
  console.log("constructor     :", error.constructor.name);
}

console.log("value unchanged :", appConfig.retries);

appConfig.endpoints.api = "https://changed.example.com";
console.log("nested still writable:", appConfig.endpoints.api);

// ---- OUTPUT ----
// frozen? true
// assignment threw: TypeError
// constructor     : TypeError
// value unchanged : 3
// nested still writable: https://changed.example.com

// ---- ANSWER ----
// Writing to a frozen object throws a TypeError in strict mode, and freeze only
// protects the top level.
