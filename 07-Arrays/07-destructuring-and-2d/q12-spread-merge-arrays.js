/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q12
   ============================================================= */

// ---- QUESTION ----
// Merge two or more arrays into a single new array with the spread operator,
// and compare it with concat().

// ---- EXPLANATION ----
// Inside a new array literal, ...someArray pours that array's elements in one by one.
// The result is a brand new array; none of the source arrays are changed.
// Because it is just a literal, you can put extra elements anywhere in the mix.
// concat() does the same job, and it also accepts loose values, not only arrays.
// Trap: spread and concat both copy only the top level - shared nested objects
// stay shared, which is the subject of the next question.

// ---- CODE ----
const morningTasks = ["wake up", "exercise"];
const eveningTasks = ["read", "sleep"];

console.log("Step 1 - morningTasks:", morningTasks);
console.log("Step 1 - eveningTasks:", eveningTasks);

const wholeDayTasks = [...morningTasks, ...eveningTasks];
console.log("Step 2 - merged with spread:", wholeDayTasks);

// Extra items can sit anywhere in the literal
const dayWithLunch = [...morningTasks, "lunch", ...eveningTasks, "review"];
console.log("Step 3 - extras mixed in:", dayWithLunch);

// concat does the same, and also takes loose values
const mergedWithConcat = morningTasks.concat(eveningTasks);
const concatWithLooseValue = morningTasks.concat("snack", eveningTasks);
console.log("Step 4 - concat:", mergedWithConcat);
console.log("Step 4 - concat with a loose value:", concatWithLooseValue);

// Sources are untouched and the result is a different array
console.log("Step 5 - sources unchanged:", morningTasks, eveningTasks);
console.log("Step 5 - same array as source?", wholeDayTasks === morningTasks);

// Spreading three at once
const weekendTasks = ["travel"];
console.log("Step 6 - three merged:", [...morningTasks, ...eveningTasks, ...weekendTasks]);

// ---- OUTPUT ----
// Step 1 - morningTasks: [ 'wake up', 'exercise' ]
// Step 1 - eveningTasks: [ 'read', 'sleep' ]
// Step 2 - merged with spread: [ 'wake up', 'exercise', 'read', 'sleep' ]
// Step 3 - extras mixed in: [ 'wake up', 'exercise', 'lunch', 'read', 'sleep', 'review' ]
// Step 4 - concat: [ 'wake up', 'exercise', 'read', 'sleep' ]
// Step 4 - concat with a loose value: [ 'wake up', 'exercise', 'snack', 'read', 'sleep' ]
// Step 5 - sources unchanged: [ 'wake up', 'exercise' ] [ 'read', 'sleep' ]
// Step 5 - same array as source? false
// Step 6 - three merged: [ 'wake up', 'exercise', 'read', 'sleep', 'travel' ]

// ---- ANSWER ----
// [...first, ...second] builds a new merged array and leaves the sources alone.
// concat() does the same and additionally accepts plain values as arguments.
