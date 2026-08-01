/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you group an array of items into a plain object keyed by the
// result of a callback, without hand-writing a reduce-based grouping loop?

// ---- EXPLANATION ----
// `Object.groupBy(items, callback)` runs `callback` on every item and
// buckets the items into a plain object, using each callback return value
// as a key and an array of matching items as the value. This replaces the
// common `array.reduce((groups, item) => {...}, {})` grouping pattern with
// a single built-in call. Since it is a newer addition, a defensive
// feature-check (`typeof Object.groupBy === "function"`) keeps the code
// portable to older runtimes.

// ---- CODE ----
const inventoryItems = [
  { name: "apple", category: "fruit" },
  { name: "carrot", category: "vegetable" },
  { name: "banana", category: "fruit" },
  { name: "potato", category: "vegetable" },
];

if (typeof Object.groupBy === "function") {
  console.log("Object.groupBy is natively available");
  const groupedByCategory = Object.groupBy(
    inventoryItems,
    (item) => item.category
  );
  console.log("grouped result ->", groupedByCategory);
} else {
  console.log("Object.groupBy not available on this runtime, falling back");
  const groupedByCategory = inventoryItems.reduce((groups, item) => {
    (groups[item.category] ??= []).push(item);
    return groups;
  }, {});
  console.log("fallback grouped result ->", groupedByCategory);
}

// ---- OUTPUT ----
// Object.groupBy is natively available
// grouped result -> [Object: null prototype] {
//   fruit: [
//     { name: 'apple', category: 'fruit' },
//     { name: 'banana', category: 'fruit' }
//   ],
//   vegetable: [
//     { name: 'carrot', category: 'vegetable' },
//     { name: 'potato', category: 'vegetable' }
//   ]
// }

// ---- ANSWER ----
// `Object.groupBy(items, callback)` buckets items into a plain object by
// callback-returned key in one call, guarded here with a feature check for portability.
