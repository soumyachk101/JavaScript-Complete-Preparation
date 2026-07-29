/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q21
   ============================================================= */

// ---- QUESTION ----
// When should you use structuredClone() instead of the JSON round trip?

// ---- EXPLANATION ----
// structuredClone is the built-in deep clone. It keeps Date, Map, Set, RegExp
// and typed arrays as real objects, and it handles circular references, which
// JSON.stringify refuses outright.
// Real-world use: cloning app state that holds dates or lookup Maps.
// The common trap: it throws a DataCloneError on functions and it drops the
// prototype, so a class instance comes back as a plain object.

// ---- CODE ----
const appState = {
  savedAt: new Date("2024-01-15T10:30:00.000Z"),
  prices: new Map([["mouse", 450]]),
  tags: new Set(["new"]),
};

const jsonClone = JSON.parse(JSON.stringify(appState));
console.log("json clone =", jsonClone);

const structuredClonedState = structuredClone(appState);
console.log("date survives ->", structuredClonedState.savedAt instanceof Date);
console.log("map survives ->", structuredClonedState.prices.get("mouse"));
console.log("set survives ->", structuredClonedState.tags.has("new"));

const cyclicNode = { name: "root" };
cyclicNode.self = cyclicNode;
console.log("cycle handled ->", structuredClone(cyclicNode).self.name);

try {
  structuredClone({ run() {} });
} catch (cloneError) {
  console.log("functions still fail ->", cloneError.name);
}

// ---- OUTPUT ----
// json clone = { savedAt: '2024-01-15T10:30:00.000Z', prices: {}, tags: {} }
// date survives -> true
// map survives -> 450
// set survives -> true
// cycle handled -> root
// functions still fail -> DataCloneError

// ---- ANSWER ----
// Use structuredClone when the data holds Date, Map, Set or cycles; use the JSON
// round trip only for plain JSON-safe data. Neither one can clone functions.
