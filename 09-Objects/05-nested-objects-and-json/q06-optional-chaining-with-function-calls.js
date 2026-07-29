/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you call a method that might not exist?

// ---- EXPLANATION ----
// Write handler.onSave?.() — the ?.() calls the function only when it exists,
// otherwise the whole expression is undefined and nothing is called.
// This is different from ?. before a property: here the check is on whether
// the thing on the left is callable at all.
// Real-world use: optional callbacks and plugin hooks.
// The common trap: it only tolerates null and undefined. If the property holds
// a non-function value like a number, ?.() still throws.

// ---- CODE ----
const loggerPlugin = {
  onStart() { return "plugin started"; },
};

console.log("existing hook =", loggerPlugin.onStart?.());
console.log("missing hook =", loggerPlugin.onFinish?.());

const brokenPlugin = { onStart: 42 };
try {
  brokenPlugin.onStart?.();
} catch (callError) {
  console.log("not a function ->", callError.message);
}

const nestedApi = { service: { fetchName: () => "Soumya" } };
console.log("nested optional call =", nestedApi.service?.fetchName?.());
console.log("missing service =", nestedApi.database?.fetchName?.());

// ---- OUTPUT ----
// existing hook = plugin started
// missing hook = undefined
// not a function -> brokenPlugin.onStart is not a function
// nested optional call = Soumya
// missing service = undefined

// ---- ANSWER ----
// Use ?.() — the call happens only if the value is not null or undefined;
// a non-function value still throws a TypeError.
