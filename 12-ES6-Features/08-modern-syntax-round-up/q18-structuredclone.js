/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you deep-clone an object (including nested objects/arrays) using a
// built-in runtime function, and what does it handle that the old
// `JSON.parse(JSON.stringify(obj))` trick does not?

// ---- EXPLANATION ----
// `structuredClone(value)` produces a deep copy: nested objects and arrays
// are cloned recursively, not shared by reference with the original. The
// older trick of `JSON.parse(JSON.stringify(obj))` also deep-clones, but it
// only round-trips what JSON can represent - it silently turns a `Date`
// into a plain string, and drops things like `undefined`, functions, and
// Maps/Sets. `structuredClone` preserves real `Date` objects (and Map/Set,
// and circular references) because it uses the structured clone algorithm,
// not JSON text as an intermediate format.

// ---- CODE ----
const originalRecord = {
  title: "Meeting",
  createdAt: new Date("2026-01-15T10:00:00.000Z"),
  tags: ["urgent", "team"],
};

const jsonTrickClone = JSON.parse(JSON.stringify(originalRecord));
const structuredCloneCopy = structuredClone(originalRecord);

console.log("original createdAt is a Date?", originalRecord.createdAt instanceof Date);
console.log("JSON-trick createdAt is a Date?", jsonTrickClone.createdAt instanceof Date);
console.log("JSON-trick createdAt value    ->", jsonTrickClone.createdAt);
console.log(
  "structuredClone createdAt is a Date?",
  structuredCloneCopy.createdAt instanceof Date
);
console.log("structuredClone createdAt value ->", structuredCloneCopy.createdAt.toISOString());

structuredCloneCopy.tags.push("modified");
console.log("original tags untouched by clone mutation ->", originalRecord.tags);

// ---- OUTPUT ----
// original createdAt is a Date? true
// JSON-trick createdAt is a Date? false
// JSON-trick createdAt value    -> 2026-01-15T10:00:00.000Z
// structuredClone createdAt is a Date? true
// structuredClone createdAt value -> 2026-01-15T10:00:00.000Z
// original tags untouched by clone mutation -> [ 'urgent', 'team' ]

// ---- ANSWER ----
// `structuredClone()` deep-clones and preserves real types like Date (and
// Map/Set/circular refs), while the JSON.parse/stringify trick flattens Dates to strings.
