/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q18
   ============================================================= */

// ---- QUESTION ----
// Why does a Map or a Set stringify to an empty object?

// ---- EXPLANATION ----
// JSON.stringify only serializes an object's own enumerable properties. A Map
// keeps its entries in internal slots, not as properties, so there is nothing
// visible to write and you get {}.
// A Set has the same problem. Neither has a toJSON method to help.
// Real-world use: caches and lookup tables built on Map cannot be saved directly.
// The common trap: it fails silently — no error, just empty data. Convert with
// Object.fromEntries(map) or Array.from(set) before stringifying.

// ---- CODE ----
const priceMap = new Map([["keyboard", 1200], ["mouse", 450]]);
const tagSet = new Set(["new", "sale"]);

console.log("map size before =", priceMap.size);
console.log("map stringified =", JSON.stringify(priceMap));
console.log("set stringified =", JSON.stringify(tagSet));
console.log("own keys of the map =", Object.keys(priceMap));

const savableMap = JSON.stringify(Object.fromEntries(priceMap));
const savableSet = JSON.stringify(Array.from(tagSet));
console.log("map converted =", savableMap);
console.log("set converted =", savableSet);

const restoredMap = new Map(Object.entries(JSON.parse(savableMap)));
console.log("restored lookup =", restoredMap.get("mouse"));

// ---- OUTPUT ----
// map size before = 2
// map stringified = {}
// set stringified = {}
// own keys of the map = []
// map converted = {"keyboard":1200,"mouse":450}
// set converted = ["new","sale"]
// restored lookup = 450

// ---- ANSWER ----
// Their contents live in internal slots, not own properties, so stringify sees
// nothing; convert with Object.fromEntries or Array.from before serializing.
