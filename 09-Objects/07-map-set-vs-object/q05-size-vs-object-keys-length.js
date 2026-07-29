/* =============================================================
   09-Objects / 07-map-set-vs-object / Q05
   ============================================================= */

// ---- QUESTION ----
// How is map.size different from Object.keys(obj).length?

// ---- EXPLANATION ----
// map.size is a property the Map maintains itself, so reading it is instant.
// A plain object has no size property, so you must call Object.keys(obj) which
// builds a brand new array every time and then read its .length.
// For a big object inside a loop that is real wasted work.
// Common trap: writing map.length instead of map.size. It does not throw, it
// just gives undefined, and comparisons like map.length > 0 quietly fail.

// ---- CODE ----
const inventoryObject = { pen: 10, notebook: 4, eraser: 7 };
const inventoryMap = new Map([
  ["pen", 10],
  ["notebook", 4],
  ["eraser", 7],
]);

console.log("object count =", Object.keys(inventoryObject).length);
console.log("map count =", inventoryMap.size);

console.log("map.length (wrong property) =", inventoryMap.length);
console.log("wrong check passes? =", inventoryMap.length > 0);
console.log("right check passes? =", inventoryMap.size > 0);

inventoryMap.set("marker", 2);
inventoryMap.delete("pen");
console.log("size updates automatically =", inventoryMap.size);

// size is read-only, assigning to it is ignored in non-strict mode
inventoryMap.size = 99;
console.log("size after trying to assign =", inventoryMap.size);

// ---- OUTPUT ----
// object count = 3
// map count = 3
// map.length (wrong property) = undefined
// wrong check passes? = false
// right check passes? = true
// size updates automatically = 3
// size after trying to assign = 3

// ---- ANSWER ----
// map.size is a built-in, always-current property, while Object.keys(obj).length has to build a temporary array first; and Map has no .length at all.
