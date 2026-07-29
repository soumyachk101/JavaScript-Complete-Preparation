/* =============================================================
   06-Functions / 04-scope-and-closure / Q26
   ============================================================= */

// ---- QUESTION ----
// When one function returns several closures, how do they share the same state, and why does a closure keep that data alive in memory?

// ---- BEKKHA (Bangla) ----
// Ek factory call theke jotogulo inner function return koro, sobai EK i lexical environment share kore.
// Tai ekta closure state change korle baki closure gulo sathe sathe notun value dekhe - eta shared state.
// Ei environment memory te bache thake jotokkhon kono ekta closure alive - tai closure garbage collection block kore.
// Common bug: boro data (array, DOM node) closure e dhore rekhe dewa ar function ta kokhono release na kora -> memory leak.
// Data lagbe na hole closure ta null kore dao, ba shudhu joruri value capture koro.

// ---- CODE ----
function createTaskList(listName) {
  const taskItemList = [];
  let completedCount = 0;

  function addTask(taskName) {
    taskItemList.push({ taskName: taskName, isDone: false });
    return "added -> " + taskName;
  }

  function completeTask(taskName) {
    const foundTask = taskItemList.find(function (taskItem) {
      return taskItem.taskName === taskName;
    });
    if (!foundTask) {
      return "no such task -> " + taskName;
    }
    foundTask.isDone = true;
    completedCount = completedCount + 1;
    return "completed -> " + taskName;
  }

  function getSummary() {
    return listName + ": " + completedCount + " done out of " + taskItemList.length;
  }

  return { addTask: addTask, completeTask: completeTask, getSummary: getSummary };
}

const officeList = createTaskList("Office");
console.log(officeList.addTask("write report"));
console.log(officeList.addTask("send email"));
console.log("summary ->", officeList.getSummary());
console.log(officeList.completeTask("send email"));
console.log("all three closures share the same state ->", officeList.getSummary());
console.log(officeList.completeTask("buy milk"));

const homeList = createTaskList("Home");
console.log("separate factory call, separate state ->", homeList.getSummary());

function makeDataHolder() {
  const bigNumberList = new Array(1000).fill(7);
  return function getListSize() {
    return bigNumberList.length;
  };
}

function makeSimpleValue() {
  const bigNumberList = new Array(1000).fill(7);
  return bigNumberList.length;
}

let dataHolder = makeDataHolder();
console.log("closure keeps the array alive, size ->", dataHolder());
console.log("plain return keeps only the number ->", makeSimpleValue());
dataHolder = null;
console.log("closure released, array can now be garbage collected");

// ---- OUTPUT ----
// added -> write report
// added -> send email
// summary -> Office: 0 done out of 2
// completed -> send email
// all three closures share the same state -> Office: 1 done out of 2
// no such task -> buy milk
// separate factory call, separate state -> Home: 0 done out of 0
// closure keeps the array alive, size -> 1000
// plain return keeps only the number -> 1000
// closure released, array can now be garbage collected

// ---- UTTOR (short answer) ----
// Ek factory call er sob closure ek i environment share kore, tai state common thake.
// Jotokkhon closure alive, oi data memory te thake - tai boro data dhore rakhle memory leak hoy.
