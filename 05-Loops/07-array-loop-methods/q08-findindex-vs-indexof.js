/* =============================================================
   05-Loops / 07-array-loop-methods / Q08
   ============================================================= */

// ---- QUESTION ----
// When do you need findIndex instead of indexOf?

// ---- EXPLANATION ----
// indexOf looks for a VALUE and compares with ===, so it can't look inside
// objects. findIndex looks for a CONDITION, making it perfect for arrays of
// objects. Both give -1 if nothing is found — don't forget to check for -1,
// because list[-1] silently gives undefined and creates a bug.

// ---- CODE ----
const taskList = [
  { taskTitle: "code", isDone: false },
  { taskTitle: "test", isDone: true },
];

const doneTaskIndex = taskList.findIndex((currentTask) => currentTask.isDone);
const missingIndex = taskList.findIndex((currentTask) => currentTask.taskTitle === "deploy");

console.log("index of done task:", doneTaskIndex);
console.log("when not found:", missingIndex);

const colorList = ["red", "green", "blue"];
console.log("indexOf('blue'):", colorList.indexOf("blue"));
console.log("indexOf('pink'):", colorList.indexOf("pink"));

if (missingIndex === -1) {
  console.log("checked for -1, so no bug happened");
}

// ---- OUTPUT ----
// index of done task: 1
// when not found: -1
// indexOf('blue'): 2
// indexOf('pink'): -1
// checked for -1, so no bug happened

// ---- ANSWER ----
// Use indexOf to find a value, findIndex to find a condition. Both give -1 if not found.
