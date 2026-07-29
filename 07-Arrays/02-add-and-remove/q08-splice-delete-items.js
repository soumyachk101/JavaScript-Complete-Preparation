/* =============================================================
   07-Arrays / 02-add-and-remove / Q08
   ============================================================= */

// ---- QUESTION ----
// From a list of weekdays, delete 2 items starting at index 1 using splice(),
// and print the list before and after.

// ---- EXPLANATION ----
// splice(startIndex, deleteCount) - the first argument is where to start, the second is how many to delete.
// It can remove items from the MIDDLE of an array, which push/pop/shift cannot do.
// splice() MUTATES the original array, meaning the actual array itself changes.
// Trap: the second argument is a COUNT, NOT an end index. splice(1, 2) means starting at index 1, remove 2 items.
// If deleteCount is omitted, everything from start to the end gets removed - be careful.

// ---- CODE ----
const weekDayList = ["Mon", "Tue", "Wed", "Thu", "Fri"];
console.log("Before splice weekDayList ->", weekDayList);

weekDayList.splice(1, 2);

console.log("After splice(1, 2) ->", weekDayList);
console.log("New length ->", weekDayList.length);

const holidayList = ["Sat", "Sun", "Eid", "Puja"];
holidayList.splice(2);
console.log("splice(2) with no count removed the tail ->", holidayList);

// ---- OUTPUT ----
// Before splice weekDayList -> [ 'Mon', 'Tue', 'Wed', 'Thu', 'Fri' ]
// After splice(1, 2) -> [ 'Mon', 'Thu', 'Fri' ]
// New length -> 3
// splice(2) with no count removed the tail -> [ 'Sat', 'Sun' ]

// ---- ANSWER ----
// splice(start, deleteCount) removes items from the middle and mutates the original array.
// The second argument is a count, not an end index.
