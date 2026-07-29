/* =============================================================
   09-Objects / 07-map-set-vs-object / Q20
   ============================================================= */

// ---- QUESTION ----
// When should you pick a plain object, a Map, a Set or a WeakMap?

// ---- EXPLANATION ----
// Plain object: fixed, known fields that describe one thing — a record, a
// config, anything that must survive JSON.stringify.
// Map: keys that arrive at runtime, are not strings, or where insertion order
// and frequent add/delete matter; also the safe choice for untrusted key names.
// Set: you only care whether a value is present, and duplicates must vanish.
// WeakMap: extra data attached to objects you do not own, that must disappear
// with them.
// Common trap: picking a Map for a plain data record. It does not serialise to
// JSON and cannot be destructured, so it makes simple code harder.

// ---- CODE ----
// plain object -> a record with known fields
const userRecord = { id: 42, name: "Meera", city: "Pune" };
const { name: userName, city: userCity } = userRecord;
console.log("record destructured =", userName, "from", userCity);
console.log("record serialises =", JSON.stringify(userRecord));

// map -> runtime keys, order matters, frequent add and delete
const requestCountMap = new Map();
for (const requestPath of ["/home", "/login", "/home", "/about"]) {
  requestCountMap.set(requestPath, (requestCountMap.get(requestPath) || 0) + 1);
}
console.log("map of runtime keys =", requestCountMap);
console.log("distinct paths =", requestCountMap.size);

// set -> membership and uniqueness only
const visitedPathSet = new Set(["/home", "/login", "/home"]);
console.log("set of visited paths =", visitedPathSet);
console.log("was /about visited =", visitedPathSet.has("/about"));

// weakmap -> side data tied to an object's lifetime
const renderCache = new WeakMap();
renderCache.set(userRecord, "<div>Meera</div>");
console.log("cached markup =", renderCache.get(userRecord));
console.log("cache leaves the record clean =", JSON.stringify(userRecord));

// the trap: a Map where a record was wanted
const userAsMap = new Map(Object.entries(userRecord));
console.log("map does not serialise =", JSON.stringify(userAsMap));

// ---- OUTPUT ----
// record destructured = Meera from Pune
// record serialises = {"id":42,"name":"Meera","city":"Pune"}
// map of runtime keys = Map(3) { '/home' => 2, '/login' => 1, '/about' => 1 }
// distinct paths = 3
// set of visited paths = Set(2) { '/home', '/login' }
// was /about visited = false
// cached markup = <div>Meera</div>
// cache leaves the record clean = {"id":42,"name":"Meera","city":"Pune"}
// map does not serialise = {}

// ---- ANSWER ----
// Object for fixed JSON-friendly records, Map for dynamic or non-string keys with order and size, Set for uniqueness and membership, WeakMap for private side data that dies with its object.
