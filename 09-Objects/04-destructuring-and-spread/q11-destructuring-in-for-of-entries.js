/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you loop over an object's keys and values at the same time?

// ---- EXPLANATION ----
// Object.entries() returns an array of [key, value] pairs. A for-of loop hands
// you one pair at a time, and an array pattern splits it into two named variables.
// This is the readable replacement for pair[0] and pair[1].
// Common trap: the pattern must use square brackets, because each entry is an
// ARRAY, not an object. Curly braces there would silently give you undefined.

// ---- CODE ----
const scoreTable = { mathematics: 91, physics: 78, chemistry: 84 };

console.log("raw entries:", Object.entries(scoreTable));

for (const [subjectName, subjectScore] of Object.entries(scoreTable)) {
  console.log("subject:", subjectName, "-> score:", subjectScore);
}

// Without destructuring the same loop is far less readable.
for (const entryPair of Object.entries(scoreTable)) {
  console.log("index form:", entryPair[0], entryPair[1]);
}

// Curly braces on an array entry read keys that do not exist.
for (const { subjectName, subjectScore } of Object.entries(scoreTable)) {
  console.log("wrong pattern gives:", subjectName, subjectScore);
  break;
}

// ---- OUTPUT ----
// raw entries: [ [ 'mathematics', 91 ], [ 'physics', 78 ], [ 'chemistry', 84 ] ]
// subject: mathematics -> score: 91
// subject: physics -> score: 78
// subject: chemistry -> score: 84
// index form: mathematics 91
// index form: physics 78
// index form: chemistry 84
// wrong pattern gives: undefined undefined

// ---- ANSWER ----
// Use for-of over Object.entries() with an array pattern [key, value]; curly
// braces would not work because every entry is an array.
