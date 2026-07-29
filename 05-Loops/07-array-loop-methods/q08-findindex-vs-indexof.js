/* =============================================================
   05-Loops / 07-array-loop-methods / Q08
   ============================================================= */

// ---- QUESTION ----
// When do you need findIndex instead of indexOf?

// ---- BEKKHA (Bangla) ----
// indexOf ekta VALUE khoje ar === diye compare kore, tai object-er bhitore
// dekhte pare na. findIndex ekta CONDITION khoje, tai object array-te
// perfect. Dutoi na pele -1 dey — ei -1 check korte bhulo na, karon
// list[-1] undefined hoye chup-chap bug banabe.

// ---- CODE ----
const taskList = [
  { taskTitle: "code", isDone: false },
  { taskTitle: "test", isDone: true },
];

const doneTaskIndex = taskList.findIndex((currentTask) => currentTask.isDone);
const missingIndex = taskList.findIndex((currentTask) => currentTask.taskTitle === "deploy");

console.log("Done task-er index:", doneTaskIndex);
console.log("Na paoya gele:", missingIndex);

const colorList = ["red", "green", "blue"];
console.log("indexOf('blue'):", colorList.indexOf("blue"));
console.log("indexOf('pink'):", colorList.indexOf("pink"));

if (missingIndex === -1) {
  console.log("-1 check korlam, tai bug hoyni");
}

// ---- OUTPUT ----
// Done task-er index: 1
// Na paoya gele: -1
// indexOf('blue'): 2
// indexOf('pink'): -1
// -1 check korlam, tai bug hoyni

// ---- UTTOR (short answer) ----
// Value khujte indexOf, condition khujte findIndex. Dutoi na pele -1.
