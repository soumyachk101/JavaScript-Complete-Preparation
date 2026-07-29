/* =============================================================
   07-Arrays / 02-add-and-remove / Q18
   ============================================================= */

// ---- QUESTION ----
// Join two arrays using concat() and again using push(). Show the difference in
// mutation, and show what happens if you push an array directly.

// ---- EXPLANATION ----
// concat() joins two arrays into a NEW array, without mutating either original.
// Doing push(otherList) inserts the whole array as a SINGLE nested item - a trap.
// To merge properly you need push(...otherList), meaning spread.
// concat() is safe but creates a new array every time; in a big loop, push is faster.
// Choice: use concat if you want to protect the original, use push with spread if you want to add in place.

// ---- CODE ----
const morningTaskList = ["wake-up", "jog"];
const eveningTaskList = ["study", "sleep"];

const concatResult = morningTaskList.concat(eveningTaskList);
console.log("concat() result ->", concatResult);
console.log("morningTaskList after concat ->", morningTaskList);
console.log("eveningTaskList after concat ->", eveningTaskList);

const wrongMergeList = ["wake-up", "jog"];
wrongMergeList.push(eveningTaskList);
console.log("push(array) made a nested item ->", wrongMergeList);
console.log("Length is only ->", wrongMergeList.length);

const rightMergeList = ["wake-up", "jog"];
rightMergeList.push(...eveningTaskList);
console.log("push(...array) merged flat ->", rightMergeList);
console.log("Length is now ->", rightMergeList.length);

// ---- OUTPUT ----
// concat() result -> [ 'wake-up', 'jog', 'study', 'sleep' ]
// morningTaskList after concat -> [ 'wake-up', 'jog' ]
// eveningTaskList after concat -> [ 'study', 'sleep' ]
// push(array) made a nested item -> [ 'wake-up', 'jog', [ 'study', 'sleep' ] ]
// Length is only -> 3
// push(...array) merged flat -> [ 'wake-up', 'jog', 'study', 'sleep' ]
// Length is now -> 4

// ---- ANSWER ----
// concat() gives a new merged array and keeps the original safe.
// push(list) nests it as a single item; for a flat merge use push(...list).
