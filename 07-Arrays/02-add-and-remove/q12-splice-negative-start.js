/* =============================================================
   07-Arrays / 02-add-and-remove / Q12
   ============================================================= */

// ---- QUESTION ----
// Use a negative start index with splice() to remove the last two log entries,
// and show what happens when the negative index is bigger than the array length.

// ---- EXPLANATION ----
// Passing a negative start to splice() counts from the end: -1 means the last item.
// Formula: actual index = length + negativeStart. Length 5, start -2 -> index 3.
// Using -N is a simple way to remove items from the end without calculating the length.
// Trap: if the negative number is larger than the length (e.g. -99), JS treats it as 0.
// deleteCount, however, is never negative - a negative deleteCount is treated as 0, so nothing gets removed.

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

// ---- ANSWER ----
// A negative start is counted from the end (length + start); if it's too negative, it's treated as 0.
// A negative deleteCount means 0, so nothing gets removed at all.
