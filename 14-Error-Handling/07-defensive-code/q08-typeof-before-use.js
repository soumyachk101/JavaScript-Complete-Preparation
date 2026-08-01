/* =============================================================
   14-Error-Handling / 07-defensive-code / Q08
   ============================================================= */

// ---- QUESTION ----
// Why check `typeof value` before calling a type-specific method on it, and
// what is the classic surprise with `typeof null`?

// ---- EXPLANATION ----
// String methods such as toUpperCase exist only on strings, so calling them on
// a number or on null throws a TypeError.
// A one-line `typeof` guard turns that crash into a controlled fallback.
// The historical trap is that `typeof null` is "object", so a plain
// `typeof value === "object"` check happily lets null through and the next
// property access explodes.

// ---- CODE ----
function shoutLabel(rawLabel) {
  if (typeof rawLabel !== "string") {
    return "(not text: " + typeof rawLabel + ")";
  }
  return rawLabel.toUpperCase();
}

const rawLabels = ["ready", 42, null, undefined, ["ready"]];
for (const rawLabel of rawLabels) {
  console.log(JSON.stringify(rawLabel), "->", shoutLabel(rawLabel));
}

try {
  const brokenLabel = null;
  brokenLabel.toUpperCase();
} catch (error) {
  console.log("no guard at all:", error.name);
}

console.log("typeof null       :", typeof null);
console.log("null passes a naive object check:", typeof null === "object");
console.log("safe object check :", typeof null === "object" && null !== null);

// ---- OUTPUT ----
// "ready" -> READY
// 42 -> (not text: number)
// null -> (not text: object)
// undefined -> (not text: undefined)
// ["ready"] -> (not text: object)
// no guard at all: TypeError
// typeof null       : object
// null passes a naive object check: true
// safe object check : false

// ---- ANSWER ----
// Guard with `typeof` before using type-specific methods, and remember that
// `typeof null` is "object", so an object check needs `value !== null` too.
