/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q24
   ============================================================= */

// ---- QUESTION ----
// What happens if you destructure null or undefined, and how do you guard it?

// ---- EXPLANATION ----
// Destructuring reads properties off the source, and null and undefined have no
// properties, so any pattern against them throws a TypeError - even an empty one.
// The guard is "?? {}", which supplies an empty object for exactly those two
// values while letting real data (including 0 and "") pass through.
// Common trap: "|| {}" looks equivalent but also replaces valid falsy sources,
// and spread is NOT affected - spreading null is a harmless no-op.

// ---- CODE ----
function readUserName(maybeUser) {
  const { userName = "guest" } = maybeUser ?? {};
  return userName;
}

console.log("real object   ->", readUserName({ userName: "farah" }));
console.log("empty object  ->", readUserName({}));
console.log("null          ->", readUserName(null));
console.log("undefined     ->", readUserName(undefined));

// Without the guard it throws.
try {
  const { userName } = null;
  console.log("never reached:", userName);
} catch (error) {
  console.log("caught:", error.message);
}

// Even an empty pattern throws on undefined.
try {
  const {} = undefined;
} catch (error) {
  console.log("caught:", error.message);
}

// Spread, unlike destructuring, tolerates null and undefined.
console.log("spread of null is safe:", { id: 1, ...null, ...undefined });

// ---- OUTPUT ----
// real object   -> farah
// empty object  -> guest
// null          -> guest
// undefined     -> guest
// caught: Cannot destructure property 'userName' of 'null' as it is null.
// caught: Cannot destructure 'undefined' as it is undefined.
// spread of null is safe: { id: 1 }

// ---- ANSWER ----
// It throws a TypeError because neither value has properties; guard the source
// with "?? {}" - spreading null or undefined, by contrast, is already safe.
