/* =============================================================
   09-Objects / 03-object-static-methods / Q18
   ============================================================= */

// ---- QUESTION ----
// Which check should you use for a property: hasOwn, in, or Object.keys().includes()?

// ---- BEKKHA (Bangla) ----
// Object.hasOwn - sudhu own property, enumerable hok ba na hok. Eta-i default choice.
// in - own + inherited, tai method check korte (jemon "toString") kaje lage.
// Object.keys().includes() - sudhu own ENUMERABLE key, ar O(n) slow.
// Non-enumerable property banale keys() take dekhbe na kintu hasOwn dekhbe.

// ---- CODE ----
const dataHolder = { visibleKey: 1 };
Object.defineProperty(dataHolder, "hiddenKey", { value: 2, enumerable: false });
const childHolder = Object.create(dataHolder);
childHolder.ownChildKey = 3;

console.log("hasOwn hiddenKey =", Object.hasOwn(dataHolder, "hiddenKey"));
console.log("keys().includes hiddenKey =", Object.keys(dataHolder).includes("hiddenKey"));
console.log("child hasOwn visibleKey =", Object.hasOwn(childHolder, "visibleKey"));
console.log("child 'visibleKey' in =", "visibleKey" in childHolder);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Default-e Object.hasOwn; inherited-o chaile in; keys().includes shudhu enumerable dhore.
