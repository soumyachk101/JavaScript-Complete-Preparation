/* =============================================================
   09-Objects / 08-practice-problems / Q11
   ============================================================= */

// ---- QUESTION ----
// When searching an array of objects, when do you use find, filter, and some?

// ---- EXPLANATION ----
// find returns the first matching object, filter returns an array of every
// match, and some returns just true or false.
// The trap is using filter when you only need one item and then reading [0] —
// filter keeps scanning the whole array and gives an empty array on no match.
// An empty array is truthy, so `if (filtered)` is always true — check .length.

// ---- CODE ----
const taskList = [
  { taskName: "write docs", isDone: true },
  { taskName: "fix bug", isDone: false },
  { taskName: "ship release", isDone: false },
];

const firstPending = taskList.find((currentTask) => !currentTask.isDone);
const allPending = taskList.filter((currentTask) => !currentTask.isDone);
const hasPending = taskList.some((currentTask) => !currentTask.isDone);
const noMatches = taskList.filter((currentTask) => currentTask.taskName === "deploy");

console.log("first pending =", firstPending.taskName);
console.log("all pending =", allPending.map((currentTask) => currentTask.taskName));
console.log("has any pending =", hasPending);
console.log("all done =", taskList.every((currentTask) => currentTask.isDone));
console.log("no matches =", noMatches, "-> truthy?", Boolean(noMatches), "-> length", noMatches.length);

// ---- OUTPUT ----
// first pending = fix bug
// all pending = [ 'fix bug', 'ship release' ]
// has any pending = true
// all done = false
// no matches = [] -> truthy? true -> length 0

// ---- ANSWER ----
// find for the first match, filter for all matches, some/every for a boolean; check .length, not truthiness.
