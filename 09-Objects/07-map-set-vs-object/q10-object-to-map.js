/* =============================================================
   09-Objects / 07-map-set-vs-object / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you convert a plain object into a Map?

// ---- EXPLANATION ----
// new Map(Object.entries(obj)) is the standard way: Object.entries gives an
// array of [key, value] pairs and the Map constructor accepts exactly that.
// This is handy when you receive JSON but then need ordering, .size, or keys
// that are not strings.
// Object.entries only reads OWN ENUMERABLE string keys, so inherited and
// symbol keys are dropped.
// Common trap: passing the object straight into new Map(obj). A plain object
// is not iterable, so that throws a TypeError.

// ---- CODE ----
const configObject = { host: "localhost", port: 8080, secure: false };

const configMap = new Map(Object.entries(configObject));
console.log("entries array =", Object.entries(configObject));
console.log("map built =", configMap);
console.log("map size =", configMap.size);
console.log("get port =", configMap.get("port"));

try {
  const brokenMap = new Map(configObject);
  console.log("never reached =", brokenMap);
} catch (conversionError) {
  console.log("new Map(object) failed:", conversionError.message);
}

// inherited keys are not copied
const baseDefaults = { retries: 3 };
const derivedConfig = Object.create(baseDefaults);
derivedConfig.timeout = 500;
console.log("inherited value is readable =", derivedConfig.retries);
console.log("but entries only has own keys =", Object.entries(derivedConfig));

// ---- OUTPUT ----
// entries array = [ [ 'host', 'localhost' ], [ 'port', 8080 ], [ 'secure', false ] ]
// map built = Map(3) { 'host' => 'localhost', 'port' => 8080, 'secure' => false }
// map size = 3
// get port = 8080
// new Map(object) failed: object is not iterable (cannot read property Symbol(Symbol.iterator))
// inherited value is readable = 3
// but entries only has own keys = [ [ 'timeout', 500 ] ]

// ---- ANSWER ----
// Use new Map(Object.entries(obj)); passing the object itself throws because plain objects are not iterable.
