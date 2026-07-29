/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q16
   ============================================================= */

// ---- QUESTION ----
// What are the ways to copy an array, and do they copy nested values?

// ---- EXPLANATION ----
// [...list], list.slice() and Array.from(list) all create a new top-level
// array, so pushing into the copy no longer affects the original.
// All three are shallow: if the elements are objects, both arrays point at the
// same objects. For that, use structuredClone.

// ---- CODE ----
const originalList = [1, 2, 3];

const spreadCopy = [...originalList];
spreadCopy.push(4);
console.log("original after push into copy:", originalList);
console.log("copy:", spreadCopy);

const objectList = [{ name: "Soumya" }];
const shallowCopy = [...objectList];
shallowCopy[0].name = "Changed";
console.log("nested object shared:", objectList[0].name);

const deepCopy = structuredClone(objectList);
deepCopy[0].name = "Independent";
console.log("after structuredClone:", objectList[0].name, "|", deepCopy[0].name);

// ---- OUTPUT ----
// original after push into copy: [ 1, 2, 3 ]
// copy: [ 1, 2, 3, 4 ]
// nested object shared: Changed
// after structuredClone: Changed | Independent

// ---- ANSWER ----
// Spread, slice() and Array.from all copy the top level only; structuredClone
// copies nested objects too.
