/* =============================================================
   09-Objects / 07-map-set-vs-object / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a Map, and how is it different from a plain object?

// ---- EXPLANATION ----
// A plain object is a key-value store where every key is turned into a string
// (or a symbol). A Map is a dedicated key-value collection that keeps keys
// exactly as they are, remembers insertion order, and exposes .size directly.
// You read and write a Map with .get() / .set() instead of bracket notation.
// Common trap: writing map["name"] = value looks fine and never throws, but it
// adds a normal property to the Map object and .get("name") still returns
// undefined, because only .set() stores real Map entries.

// ---- CODE ----
const plainSettings = {};
plainSettings.theme = "dark";
plainSettings.fontSize = 16;

const mapSettings = new Map();
mapSettings.set("theme", "dark");
mapSettings.set("fontSize", 16);

console.log("plain object =", plainSettings);
console.log("map =", mapSettings);
console.log("read from object =", plainSettings.theme);
console.log("read from map =", mapSettings.get("theme"));

// the trap: bracket assignment on a Map
mapSettings["language"] = "english";
console.log("bracket set, then get =", mapSettings.get("language"));
console.log("map size stayed =", mapSettings.size);

// ---- OUTPUT ----
// plain object = { theme: 'dark', fontSize: 16 }
// map = Map(2) { 'theme' => 'dark', 'fontSize' => 16 }
// read from object = dark
// read from map = dark
// bracket set, then get = undefined
// map size stayed = 2

// ---- ANSWER ----
// A Map is a real key-value collection with .set/.get, any key type, insertion order and .size, while a plain object stringifies keys and must be used with dot or bracket access.
