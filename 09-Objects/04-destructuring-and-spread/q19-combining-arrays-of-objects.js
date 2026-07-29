/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you combine two arrays of objects and drop duplicates by id?

// ---- EXPLANATION ----
// "[...listA, ...listB]" builds one new array containing the elements of both,
// in order, without touching either source.
// To de-duplicate, feed the combined list into a Map keyed by id - a later entry
// with the same id overwrites the earlier one, then read the values back out.
// Common trap: array spread is shallow too, so the new array holds the SAME
// object references; edit one element and both arrays see the change.

// ---- CODE ----
const localUserList = [
  { userId: 1, userName: "asha" },
  { userId: 2, userName: "bilal" },
];
const remoteUserList = [
  { userId: 2, userName: "bilal-updated" },
  { userId: 3, userName: "chitra" },
];

const combinedUserList = [...localUserList, ...remoteUserList];
console.log("combined length:", combinedUserList.length);
console.log("combined names:", combinedUserList.map((oneUser) => oneUser.userName));

const uniqueUserList = [
  ...new Map(combinedUserList.map((oneUser) => [oneUser.userId, oneUser])).values(),
];
console.log("unique length:", uniqueUserList.length);
console.log("unique list:", uniqueUserList);

// The copied array shares element references with the source.
console.log("same object?", combinedUserList[0] === localUserList[0]);
combinedUserList[0].userName = "asha-edited";
console.log("source element changed too:", localUserList[0].userName);

// ---- OUTPUT ----
// combined length: 4
// combined names: [ 'asha', 'bilal', 'bilal-updated', 'chitra' ]
// unique length: 3
// unique list: [
//   { userId: 1, userName: 'asha' },
//   { userId: 2, userName: 'bilal-updated' },
//   { userId: 3, userName: 'chitra' }
// ]
// same object? true
// source element changed too: asha-edited

// ---- ANSWER ----
// Spread both arrays into one, then run it through a Map keyed by id; remember
// the merged array still shares the original element references.
