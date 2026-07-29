/* =============================================================
   07-Arrays / 02-add-and-remove / Q20
   ============================================================= */

// ---- QUESTION ----
// Use toSpliced() to delete, insert and replace items in a booking list, and prove
// that the original list stays exactly the same after every call.

// ---- EXPLANATION ----
// toSpliced() is the non-mutating version of splice(), available in Node 20+ / modern browsers.
// The arguments are EXACTLY the same as splice(): (start, deleteCount, ...newItems).
// Big difference: it returns a NEW array, not the removed items - the opposite of splice.
// So the original array never changes, and it can also be written in a chain.
// If you need the removed items, you'll still need the classic splice(); toSpliced() doesn't provide that.

// ---- CODE ----
const bookingList = ["seat-A1", "seat-A2", "seat-A3", "seat-A4"];

const afterDelete = bookingList.toSpliced(1, 2);
const afterInsert = bookingList.toSpliced(2, 0, "seat-NEW");
const afterReplace = bookingList.toSpliced(0, 1, "seat-VIP", "seat-VIP2");

console.log("Original bookingList ->", bookingList);
console.log("toSpliced(1, 2) delete ->", afterDelete);
console.log("toSpliced(2, 0, new) insert ->", afterInsert);
console.log("toSpliced(0, 1, x, y) replace ->", afterReplace);
console.log("Original still length ->", bookingList.length);
console.log("Chained example ->", bookingList.toSpliced(0, 1).toSpliced(-1, 1));

// ---- OUTPUT ----
// Original bookingList -> [ 'seat-A1', 'seat-A2', 'seat-A3', 'seat-A4' ]
// toSpliced(1, 2) delete -> [ 'seat-A1', 'seat-A4' ]
// toSpliced(2, 0, new) insert -> [ 'seat-A1', 'seat-A2', 'seat-NEW', 'seat-A3', 'seat-A4' ]
// toSpliced(0, 1, x, y) replace -> [ 'seat-VIP', 'seat-VIP2', 'seat-A2', 'seat-A3', 'seat-A4' ]
// Original still length -> 4
// Chained example -> [ 'seat-A2', 'seat-A3' ]

// ---- ANSWER ----
// toSpliced() = splice()'s behavior, but returns a new array and keeps the original safe.
// If you need the removed items, there's no way around the original splice().
