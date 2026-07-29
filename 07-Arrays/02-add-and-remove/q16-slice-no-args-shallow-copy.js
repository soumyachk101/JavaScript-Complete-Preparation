/* =============================================================
   07-Arrays / 02-add-and-remove / Q16
   ============================================================= */

// ---- QUESTION ----
// Use slice() with no arguments to copy an array, then show that the copy is a
// different array but still shares the same nested objects (shallow copy).

// ---- BEKKHA (Bangla) ----
// slice() argument chhara puro array-er ekta copy dey - classic clone trick.
// Copy ta ALADA array, tai copy-te push korle original-e kichu hoy na.
// Kintu eta SHALLOW copy: bhitorer object gulor reference-i copy hoy, notun object hoy na.
// Tai copy-r bhitorer object-er property bodlale original-eo bodle jay - boro trap.
// Deep copy lagle structuredClone() ba per-item notun object banano lage.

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

// ---- UTTOR (short answer) ----
// slice() = shallow copy: bairer array notun, kintu bhitorer object gulo share kora.
// Nested data safe rakhte structuredClone() use korun.
