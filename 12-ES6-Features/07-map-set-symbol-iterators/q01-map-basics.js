/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you create a Map and use set, get, has, delete and size to manage a
// collection of key-value pairs?

// ---- EXPLANATION ----
// A Map is a built-in collection of key-value pairs that remembers insertion order.
// set(key, value) stores a pair and returns the Map itself so calls can be chained,
// get reads a value back, has asks whether a key exists, delete removes one pair,
// and size reports how many pairs are left.
// The common trap is writing map.length or map["pencil"]: a Map has no length, and
// bracket access creates a normal property instead of a real Map entry.

// ---- CODE ----
const stockByItem = new Map();

stockByItem.set("pencil", 12).set("eraser", 5).set("notebook", 30);
console.log("the map:", stockByItem);
console.log("size:", stockByItem.size);

console.log("get pencil:", stockByItem.get("pencil"));
console.log("get stapler (missing):", stockByItem.get("stapler"));
console.log("has eraser:", stockByItem.has("eraser"));
console.log("has stapler:", stockByItem.has("stapler"));

console.log("delete eraser:", stockByItem.delete("eraser"));
console.log("delete eraser again:", stockByItem.delete("eraser"));
console.log("size after delete:", stockByItem.size);

// setting an existing key overwrites the value, it does not add a second entry
stockByItem.set("pencil", 20);
console.log("after overwrite:", stockByItem);

// the trap: bracket access is NOT a Map entry
stockByItem["glue"] = 99;
console.log("has glue as a Map key:", stockByItem.has("glue"));
console.log("size is still:", stockByItem.size);

// ---- OUTPUT ----
// the map: Map(3) { 'pencil' => 12, 'eraser' => 5, 'notebook' => 30 }
// size: 3
// get pencil: 12
// get stapler (missing): undefined
// has eraser: true
// has stapler: false
// delete eraser: true
// delete eraser again: false
// size after delete: 2
// after overwrite: Map(2) { 'pencil' => 20, 'notebook' => 30 }
// has glue as a Map key: false
// size is still: 2

// ---- ANSWER ----
// Use new Map() plus set/get/has/delete and read size for the count; never use
// bracket access or .length on a Map.
