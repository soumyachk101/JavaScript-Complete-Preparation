/* =============================================================
   03-Operators / 02-assignment / Q07
   ============================================================= */

// ---- QUESTION ----
// What does &&= do and when is it actually useful?

// ---- EXPLANATION ----
// "target &&= value" assigns only when target is already TRUTHY, so it is
// shorthand for "target = target && value".
// It is the mirror image of ||=: instead of filling in a missing value it
// TRANSFORMS a value that already exists.
// Typical uses are normalising an optional field (trim it only if present) or
// downgrading a flag when another condition fails.
// It short-circuits, so the right side never runs on a falsy target.

// ---- CODE ----
const formInput = { fullName: "  Ada Lovelace  ", nickname: "", ageText: "36" };

const normalised = { ...formInput };
normalised.fullName &&= normalised.fullName.trim();
normalised.nickname &&= normalised.nickname.trim();
console.log("normalised:", JSON.stringify(normalised));

// Without &&= you would need a guard to avoid calling trim on undefined.
const partialInput = { fullName: undefined };
partialInput.fullName &&= partialInput.fullName.trim();
console.log("undefined field stays:", partialInput.fullName);

// Downgrading a flag.
let isEditorEnabled = true;
const userHasWritePermission = false;
isEditorEnabled &&= userHasWritePermission;
console.log("isEditorEnabled:", isEditorEnabled);

// Short-circuit proof.
function auditTrail(label) {
  console.log("  -> auditTrail ran for", label);
  return "logged";
}
let truthyTarget = "value";
truthyTarget &&= auditTrail("truthyTarget");
console.log("truthy target ->", truthyTarget);

let falsyTarget = 0;
falsyTarget &&= auditTrail("falsyTarget");
console.log("falsy target  ->", falsyTarget);

// ---- OUTPUT ----
// normalised: {"fullName":"Ada Lovelace","nickname":"","ageText":"36"}
// undefined field stays: undefined
// isEditorEnabled: false
//   -> auditTrail ran for truthyTarget
// truthy target -> logged
// falsy target  -> 0

// ---- ANSWER ----
// &&= assigns only when the target is already truthy, so it transforms existing
// values instead of supplying defaults.
