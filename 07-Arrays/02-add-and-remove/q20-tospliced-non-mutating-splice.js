/* =============================================================
   07-Arrays / 02-add-and-remove / Q20
   ============================================================= */

// ---- QUESTION ----
// Use toSpliced() to delete, insert and replace items in a booking list, and prove
// that the original list stays exactly the same after every call.

// ---- BEKKHA (Bangla) ----
// toSpliced() holo splice()-er non-mutating version, Node 20+ / modern browser-e ache.
// Argument gulo splice()-er sathe HUBHU ek: (start, deleteCount, ...newItems).
// Boro difference: eta NOTUN array return kore, remove kora item na - splice ulta.
// Tai original array kokhono bodlay na, chain kore likha-o jay.
// Remove kora item lagle purano splice() lagbe, toSpliced() seta dey na.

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

// ---- UTTOR (short answer) ----
// toSpliced() = splice()-er niyom, kintu notun array return kore ar original bachay.
// Removed items lagle purano splice() chhara upay nei.
