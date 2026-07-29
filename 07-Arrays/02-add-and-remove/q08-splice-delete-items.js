/* =============================================================
   07-Arrays / 02-add-and-remove / Q08
   ============================================================= */

// ---- QUESTION ----
// From a list of weekdays, delete 2 items starting at index 1 using splice(),
// and print the list before and after.

// ---- BEKKHA (Bangla) ----
// splice(startIndex, deleteCount) - prothom argument kothay theke suru, ditiyo koyta muchbe.
// Eta array-er MAJHKHAN theke item muche dite pare, ja push/pop/shift pare na.
// splice() original array ke MUTATE kore, mane asol array-i bodle jay.
// Trap: ditiyo argument holo COUNT, end index NA. splice(1, 2) mane index 1 theke 2 ta.
// deleteCount na dile start theke sesh porjonto sob muche jay - shabdhan.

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

// ---- UTTOR (short answer) ----
// splice(start, deleteCount) majhkhan theke item muche dey ebong original array mutate kore.
// Ditiyo argument count, end index noy.
