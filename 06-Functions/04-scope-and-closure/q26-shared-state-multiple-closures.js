/* =============================================================
   06-Functions / 04-scope-and-closure / Q26
   ============================================================= */

// ---- QUESTION ----
// When one function returns several closures, how do they share the same state, and why does a closure keep that data alive in memory?

// ---- EXPLANATION ----
// When several inner functions are returned from one factory call, they all share the SAME lexical environment.
// So if one closure changes the state, the other closures immediately see the new value too - this is shared state.
// This environment stays alive in memory as long as any one closure is alive - so closures block garbage collection.
// Common bug: holding onto large data (array, DOM node) in a closure and
// never releasing that function -> memory leak.
// If the data isn't needed anymore, set the closure to null, or only capture the necessary value.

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

// ---- ANSWER ----
// All closures from one factory call share the same environment, so state stays common.
// As long as a closure is alive, that data stays in memory - holding onto large data causes a memory leak.
