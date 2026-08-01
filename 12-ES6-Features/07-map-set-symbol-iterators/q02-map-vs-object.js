/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q02
   ============================================================= */

// ---- QUESTION ----
// Why is a Map generally preferred over a plain object for dynamic key-value
// data, and what goes wrong when you use "constructor" or "toString" as a
// key on a plain object?

// ---- EXPLANATION ----
// A plain object inherits from Object.prototype, so keys like "constructor",
// "toString" or "hasOwnProperty" already "exist" before you ever set them -
// a naive existence check on those keys can misfire. A Map is not built on
// prototype-based property lookup, so it has no such inherited noise, it
// accepts any key type, it has a real size property, and it always iterates
// in insertion order. This is why Map is the safer default for data coming
// from untrusted or dynamic key names.

// ---- CODE ----
const plainObjectStore = {};
console.log("plain object 'constructor' before ever setting it:", plainObjectStore["constructor"]);
console.log("typeof that inherited value:", typeof plainObjectStore["constructor"]);
console.log("naive truthy check misfires:", Boolean(plainObjectStore["constructor"]));

plainObjectStore["toString"] = "hammer";
console.log("after explicitly setting toString:", plainObjectStore["toString"]);

const mapStore = new Map();
console.log("map get('constructor') before ever setting it:", mapStore.get("constructor"));
console.log("map has('constructor') before ever setting it:", mapStore.has("constructor"));

mapStore.set("constructor", "wrench");
mapStore.set("toString", "hammer");
console.log("map constructor entry:", mapStore.get("constructor"));
console.log("map toString entry:", mapStore.get("toString"));
console.log("map size:", mapStore.size);

// ---- OUTPUT ----
// plain object 'constructor' before ever setting it: [Function: Object]
// typeof that inherited value: function
// naive truthy check misfires: true
// after explicitly setting toString: hammer
// map get('constructor') before ever setting it: undefined
// map has('constructor') before ever setting it: false
// map constructor entry: wrench
// map toString entry: hammer
// map size: 2

// ---- ANSWER ----
// A plain object's inherited prototype properties can collide with keys you
// pick at runtime; a Map has no prototype pollution risk, accepts any key
// type, and reports a real size, so it is the safer choice for dynamic data.
