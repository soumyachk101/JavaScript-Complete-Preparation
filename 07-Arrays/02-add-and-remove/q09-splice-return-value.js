/* =============================================================
   07-Arrays / 02-add-and-remove / Q09
   ============================================================= */

// ---- QUESTION ----
// Capture and print the value that splice() returns when deleting items,
// and also when it deletes nothing.

// ---- BEKKHA (Bangla) ----
// splice() return kore ekta NOTUN ARRAY, jate sudhu remove kora item gulo thake.
// Onek beginner bhabe splice() updated array return kore - eta bhul, boro trap.
// Ekta-o item na muchle splice() ekta khali array [] return kore, undefined na.
// Tai chaile ek line-e remove-o kora jay abar remove hoya item-o dhora jay.
// Mone rakhun: original array mutate hoy, ar return value = removed items list.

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

// ---- UTTOR (short answer) ----
// splice() remove kora item gulo diye ekta notun array return kore, updated array na.
// Kichu remove na hole khali array [] pawa jay.
