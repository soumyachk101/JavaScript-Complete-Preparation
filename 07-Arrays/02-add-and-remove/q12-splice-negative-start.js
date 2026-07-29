/* =============================================================
   07-Arrays / 02-add-and-remove / Q12
   ============================================================= */

// ---- QUESTION ----
// Use a negative start index with splice() to remove the last two log entries,
// and show what happens when the negative index is bigger than the array length.

// ---- BEKKHA (Bangla) ----
// splice()-e negative start dile seta sesh theke gona hoy: -1 mane sesh item.
// Formula: actual index = length + negativeStart. Length 5, start -2 -> index 3.
// Sesh theke kichu muchte -N khub sohoj, length hisheb korte hoy na.
// Trap: negative number length theke boro hole (jemon -99) JS seta 0 dhore ney.
// deleteCount kintu kokhono negative hoy na - negative deleteCount mane 0, kichu muchbe na.

// ---- CODE ----
const logEntryList = ["log-1", "log-2", "log-3", "log-4", "log-5"];
console.log("Before splice logEntryList ->", logEntryList);

const removedFromEnd = logEntryList.splice(-2, 2);
console.log("splice(-2, 2) removed ->", removedFromEnd);
console.log("Remaining logEntryList ->", logEntryList);

const errorList = ["err-a", "err-b", "err-c"];
const removedTooFar = errorList.splice(-99, 1);
console.log("splice(-99, 1) treated start as 0, removed ->", removedTooFar);
console.log("Remaining errorList ->", errorList);

const noticeList = ["notice-x", "notice-y"];
const removedNegativeCount = noticeList.splice(0, -5);
console.log("splice(0, -5) removed ->", removedNegativeCount);
console.log("noticeList unchanged ->", noticeList);

// ---- OUTPUT ----
// Before splice logEntryList -> [ 'log-1', 'log-2', 'log-3', 'log-4', 'log-5' ]
// splice(-2, 2) removed -> [ 'log-4', 'log-5' ]
// Remaining logEntryList -> [ 'log-1', 'log-2', 'log-3' ]
// splice(-99, 1) treated start as 0, removed -> [ 'err-a' ]
// Remaining errorList -> [ 'err-b', 'err-c' ]
// splice(0, -5) removed -> []
// noticeList unchanged -> [ 'notice-x', 'notice-y' ]

// ---- UTTOR (short answer) ----
// Negative start sesh theke gona hoy (length + start), beshi negative hole 0 dhora hoy.
// Negative deleteCount mane 0, mane kichu-i muche na.
