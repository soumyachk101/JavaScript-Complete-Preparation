/* =============================================================
   09-Objects / 03-object-static-methods / Q15
   ============================================================= */

// ---- QUESTION ----
// Is Object.freeze() deep? What happens to a nested object inside a frozen object?

// ---- EXPLANATION ----
// freeze is shallow too. Only the top-level properties are locked.
// The inner object is still completely mutable — you can change things inside it.
// If you need a deep freeze, you have to write your own recursion to freeze every nested object.
// This exact thing shows up often in tests and interviews.

// ---- CODE ----
const frozenProfile = Object.freeze({
  name: "Soumya",
  socialLinks: { github: "old-handle" },
});

frozenProfile.name = "trying to change";
frozenProfile.socialLinks.github = "new-handle";

console.log("top level unchanged =", frozenProfile.name);
console.log("nested got changed =", frozenProfile.socialLinks.github);
console.log("nested isFrozen =", Object.isFrozen(frozenProfile.socialLinks));

function deepFreeze(targetObject) {
  Object.values(targetObject)
    .filter((value) => typeof value === "object" && value !== null)
    .forEach(deepFreeze);
  return Object.freeze(targetObject);
}

const deeplyFrozen = deepFreeze({ outer: { inner: 1 } });
deeplyFrozen.outer.inner = 99;
console.log("after deep freeze =", deeplyFrozen.outer.inner);

// ---- OUTPUT ----
// top level unchanged = Soumya
// nested got changed = new-handle
// nested isFrozen = false
// after deep freeze = 1

// ---- ANSWER ----
// freeze is shallow — nested objects stay mutable; a deep freeze needs your own recursion.
