/* =============================================================
   14-Error-Handling / 07-defensive-code / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you build one small helper that safely reads a nested property path
// off an object, combining optional chaining with a default value?

// ---- EXPLANATION ----
// Optional chaining (`a?.b?.c`) already protects a single known path, but
// writing it out gets unwieldy once the path is dynamic or comes from
// configuration, and it still gives you `undefined` on a miss rather than a
// meaningful default.
// A `getPath(object, path, fallbackValue)` helper walks the path segment by
// segment, bailing out to the fallback the moment any step is missing,
// combining the ideas from Q04/Q06 (optional chaining and nullish
// coalescing) into one reusable tool.
// The trap: stopping the walk only on `undefined` misses `null` links in the
// chain - check for both, exactly like optional chaining does natively.

// ---- CODE ----
function getPath(object, path, fallbackValue) {
  const segments = path.split(".");
  let current = object;
  for (const segment of segments) {
    if (current === undefined || current === null) {
      return fallbackValue;
    }
    current = current[segment];
  }
  return current ?? fallbackValue;
}

const userProfile = { address: { city: "Bristol", geo: null } };

console.log("existing path    :", getPath(userProfile, "address.city", "unknown"));
console.log("missing branch   :", getPath(userProfile, "address.country", "unknown"));
console.log("null in the chain:", getPath(userProfile, "address.geo.lat", "unknown"));

// ---- OUTPUT ----
// existing path    : Bristol
// missing branch   : unknown
// null in the chain: unknown

// ---- ANSWER ----
// getPath walks a dotted path one segment at a time, returning a named
// fallback the moment it meets undefined or null instead of crashing.
