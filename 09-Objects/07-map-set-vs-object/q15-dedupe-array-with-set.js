/* =============================================================
   09-Objects / 07-map-set-vs-object / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you remove duplicates from an array using a Set?

// ---- EXPLANATION ----
// [...new Set(list)] is the shortest de-duplication in JavaScript: the Set drops
// repeats, and spreading turns it back into an array in first-seen order.
// A Set is iterable, so Array.from(new Set(list)) works exactly the same way.
// This only compares by value, so an array of objects is NOT de-duplicated by
// content — for that you key a Map by an id and take its values.
// Common trap: forgetting to spread. new Set(list) is a Set, and calling array
// methods like .map() on it throws.

// ---- CODE ----
const rawTagList = ["node", "react", "node", "css", "react", "node"];

const uniqueTagList = [...new Set(rawTagList)];
console.log("original =", rawTagList);
console.log("unique =", uniqueTagList);
console.log("removed count =", rawTagList.length - uniqueTagList.length);

const sameWithArrayFrom = Array.from(new Set(rawTagList));
console.log("Array.from version =", sameWithArrayFrom);

try {
  new Set(rawTagList).map(function (tagName) {
    return tagName.toUpperCase();
  });
} catch (setError) {
  console.log("map on a Set failed:", setError.message);
}

const orderList = [
  { id: 1, item: "pen" },
  { id: 2, item: "book" },
  { id: 1, item: "pen" },
];
console.log("objects are not de-duplicated =", new Set(orderList).size);

const uniqueOrderList = [...new Map(orderList.map(function (orderRecord) {
  return [orderRecord.id, orderRecord];
})).values()];
console.log("de-duplicated by id =", uniqueOrderList);

// ---- OUTPUT ----
// original = [ 'node', 'react', 'node', 'css', 'react', 'node' ]
// unique = [ 'node', 'react', 'css' ]
// removed count = 3
// Array.from version = [ 'node', 'react', 'css' ]
// map on a Set failed: (intermediate value).map is not a function
// objects are not de-duplicated = 3
// de-duplicated by id = [ { id: 1, item: 'pen' }, { id: 2, item: 'book' } ]

// ---- ANSWER ----
// Use [...new Set(list)]; for objects, key a Map by a unique field and read its .values() instead.
