/* =============================================================
   07-Arrays / 02-add-and-remove / Q09
   ============================================================= */

// ---- QUESTION ----
// Capture and print the value that splice() returns when deleting items,
// and also when it deletes nothing.

// ---- EXPLANATION ----
// splice() returns a NEW ARRAY that contains only the removed items.
// Many beginners think splice() returns the updated array - that's wrong, a major trap.
// If nothing is removed, splice() returns an empty array [], not undefined.
// So you can both remove and capture what was removed in a single line.
// Remember: the original array is mutated, and the return value = the list of removed items.

// ---- CODE ----
const studentList = ["Ayan", "Bipul", "Chumki", "Dipa", "Emon"];
console.log("Before splice studentList ->", studentList);

const removedStudents = studentList.splice(1, 3);

console.log("splice() returned ->", removedStudents);
console.log("Is returned value an array? ->", Array.isArray(removedStudents));
console.log("Remaining studentList ->", studentList);

const nothingRemoved = studentList.splice(1, 0);
console.log("splice(1, 0) returned ->", nothingRemoved);
console.log("Length of that result ->", nothingRemoved.length);

// ---- OUTPUT ----
// Before splice studentList -> [ 'Ayan', 'Bipul', 'Chumki', 'Dipa', 'Emon' ]
// splice() returned -> [ 'Bipul', 'Chumki', 'Dipa' ]
// Is returned value an array? -> true
// Remaining studentList -> [ 'Ayan', 'Emon' ]
// splice(1, 0) returned -> []
// Length of that result -> 0

// ---- ANSWER ----
// splice() returns a new array containing the removed items, not the updated array.
// If nothing is removed, you get an empty array [].
