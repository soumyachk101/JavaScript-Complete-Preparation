/* =============================================================
   07-Arrays / 03-search-and-check / Q07
   ============================================================= */

// ---- QUESTION ----
// Use the optional second argument of includes() to check whether a value appears
// only in a later part of an array, including with a negative fromIndex.

// ---- EXPLANATION ----
// includes(value, fromIndex) searches from fromIndex to the end, ignoring anything before it.
// A negative fromIndex is counted as length + fromIndex, meaning from the end.
// If the negative value is too large (e.g. -99), it clamps to 0, no error occurs.
// Trap: if fromIndex equals or exceeds the length, it always returns false, since there's nothing left to search.
// This is useful when you need to check "does this value appear in the last 3 entries" type of condition.

// ---- CODE ----
const weeklyStatuses = ["absent", "present", "present", "absent", "present"];

console.log("Step 1 - weekly statuses:", weeklyStatuses);
console.log("Step 2 - includes absent from start:", weeklyStatuses.includes("absent"));
console.log("Step 3 - includes absent from index 1:", weeklyStatuses.includes("absent", 1));
console.log("Step 4 - includes absent from index 4:", weeklyStatuses.includes("absent", 4));

console.log("Step 5 - includes absent in last 1 day (-1):", weeklyStatuses.includes("absent", -1));
console.log("Step 6 - includes absent in last 2 days (-2):", weeklyStatuses.includes("absent", -2));
console.log("Step 7 - huge negative -99 clamps to 0:", weeklyStatuses.includes("absent", -99));
console.log("Step 8 - fromIndex past the end:", weeklyStatuses.includes("absent", 10));

const lastThreeDays = weeklyStatuses.slice(-3);
console.log("Step 9 - last three days slice:", lastThreeDays);
console.log("Step 10 - same answer using slice:", lastThreeDays.includes("absent"));

// ---- OUTPUT ----
// Step 1 - weekly statuses: [ 'absent', 'present', 'present', 'absent', 'present' ]
// Step 2 - includes absent from start: true
// Step 3 - includes absent from index 1: true
// Step 4 - includes absent from index 4: false
// Step 5 - includes absent in last 1 day (-1): false
// Step 6 - includes absent in last 2 days (-2): true
// Step 7 - huge negative -99 clamps to 0: true
// Step 8 - fromIndex past the end: false
// Step 9 - last three days slice: [ 'present', 'absent', 'present' ]
// Step 10 - same answer using slice: true

// ---- ANSWER ----
// includes(value, fromIndex) only searches from fromIndex to the end.
// A negative fromIndex is counted from the end and clamps to 0 if too negative.
