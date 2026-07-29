/* =============================================================
   09-Objects / 03-object-static-methods / Q15
   ============================================================= */

// ---- QUESTION ----
// Is Object.freeze() deep? What happens to a nested object inside a frozen object?

// ---- BEKKHA (Bangla) ----
// Freeze-o shallow. Sudhu top-level property lock hoy.
// Bhitorer object ta ekhono purapuri mutable - tar bhitore change kora jay.
// Deep freeze chaile nijer recursion likhe protita nested object freeze korte hobe.
// Ei jinis test-e ar interview-te bar bar ashe.

// ---- CODE ----
const frozenProfile = Object.freeze({
  name: "Soumya",
  socialLinks: { github: "old-handle" },
});

frozenProfile.name = "bodlanor cesta";
frozenProfile.socialLinks.github = "new-handle";

console.log("top level bodlay ni =", frozenProfile.name);
console.log("nested bodle gelo =", frozenProfile.socialLinks.github);
console.log("nested isFrozen =", Object.isFrozen(frozenProfile.socialLinks));

function deepFreeze(targetObject) {
  Object.values(targetObject)
    .filter((value) => typeof value === "object" && value !== null)
    .forEach(deepFreeze);
  return Object.freeze(targetObject);
}

const deeplyFrozen = deepFreeze({ outer: { inner: 1 } });
deeplyFrozen.outer.inner = 99;
console.log("deep freeze-er por =", deeplyFrozen.outer.inner);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// freeze shallow - nested object mutable thake; deep freeze nijer recursion lage.
