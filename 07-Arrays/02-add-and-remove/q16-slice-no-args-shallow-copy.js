/* =============================================================
   07-Arrays / 02-add-and-remove / Q16
   ============================================================= */

// ---- QUESTION ----
// Use slice() with no arguments to copy an array, then show that the copy is a
// different array but still shares the same nested objects (shallow copy).

// ---- EXPLANATION ----
// slice() with no arguments gives a copy of the entire array - the classic clone trick.
// The copy is a DIFFERENT array, so pushing onto the copy doesn't affect the original.
// But this is a SHALLOW copy: the references to inner objects are copied, not new objects.
// So changing a property of an object inside the copy also changes it in the original - a big trap.
// If you need a deep copy, use structuredClone() or create new objects for each item.

// ---- CODE ----
const originalTaskList = ["write", "review"];
const copiedTaskList = originalTaskList.slice();

copiedTaskList.push("deploy");
console.log("originalTaskList ->", originalTaskList);
console.log("copiedTaskList ->", copiedTaskList);
console.log("Same array reference? ->", originalTaskList === copiedTaskList);

const originalUserList = [{ userName: "Rina", city: "Dhaka" }];
const copiedUserList = originalUserList.slice();

copiedUserList[0].city = "Khulna";
console.log("Shallow copy warning:");
console.log("  originalUserList[0] ->", originalUserList[0]);
console.log("  copiedUserList[0] ->", copiedUserList[0]);
console.log("  Same inner object? ->", originalUserList[0] === copiedUserList[0]);

const deepCopiedUserList = structuredClone(originalUserList);
deepCopiedUserList[0].city = "Sylhet";
console.log("After deep copy edit, original ->", originalUserList[0]);
console.log("Deep copy ->", deepCopiedUserList[0]);

// ---- OUTPUT ----
// originalTaskList -> [ 'write', 'review' ]
// copiedTaskList -> [ 'write', 'review', 'deploy' ]
// Same array reference? -> false
// Shallow copy warning:
//   originalUserList[0] -> { userName: 'Rina', city: 'Khulna' }
//   copiedUserList[0] -> { userName: 'Rina', city: 'Khulna' }
//   Same inner object? -> true
// After deep copy edit, original -> { userName: 'Rina', city: 'Khulna' }
// Deep copy -> { userName: 'Rina', city: 'Sylhet' }

// ---- ANSWER ----
// slice() = shallow copy: the outer array is new, but the inner objects are shared.
// Use structuredClone() to keep nested data safe.
