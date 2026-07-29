/* =============================================================
   07-Arrays / 02-add-and-remove / Q18
   ============================================================= */

// ---- QUESTION ----
// Join two arrays using concat() and again using push(). Show the difference in
// mutation, and show what happens if you push an array directly.

// ---- BEKKHA (Bangla) ----
// concat() duita array jure ekta NOTUN array dey, kono original mutate kore na.
// push(otherList) korle purota array ekta SINGLE nested item hisebe dhuke jay - trap.
// Thik vabe merge korte hole push(...otherList) mane spread lagbe.
// concat() safe kintu prottek bar notun array banay; boro loop-e push beshi fast.
// Choice: original bachate chaile concat, jaygay-i add korte chaile push spread.

// ---- CODE ----
const morningTaskList = ["wake-up", "jog"];
const eveningTaskList = ["study", "sleep"];

const concatResult = morningTaskList.concat(eveningTaskList);
console.log("concat() result ->", concatResult);
console.log("morningTaskList after concat ->", morningTaskList);
console.log("eveningTaskList after concat ->", eveningTaskList);

const wrongMergeList = ["wake-up", "jog"];
wrongMergeList.push(eveningTaskList);
console.log("push(array) made a nested item ->", wrongMergeList);
console.log("Length is only ->", wrongMergeList.length);

const rightMergeList = ["wake-up", "jog"];
rightMergeList.push(...eveningTaskList);
console.log("push(...array) merged flat ->", rightMergeList);
console.log("Length is now ->", rightMergeList.length);

// ---- OUTPUT ----
// concat() result -> [ 'wake-up', 'jog', 'study', 'sleep' ]
// morningTaskList after concat -> [ 'wake-up', 'jog' ]
// eveningTaskList after concat -> [ 'study', 'sleep' ]
// push(array) made a nested item -> [ 'wake-up', 'jog', [ 'study', 'sleep' ] ]
// Length is only -> 3
// push(...array) merged flat -> [ 'wake-up', 'jog', 'study', 'sleep' ]
// Length is now -> 4

// ---- UTTOR (short answer) ----
// concat() notun merged array dey ar original safe rakhe.
// push(list) nested kore fele, flat merge chaile push(...list) likhte hoy.
