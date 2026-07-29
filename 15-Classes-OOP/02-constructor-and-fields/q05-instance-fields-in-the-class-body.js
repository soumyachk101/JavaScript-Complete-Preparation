/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you declare an instance field directly in the class body?

// ---- EXPLANATION ----
// A field written in the class body, such as `retryCount = 0;`, is copied onto
// every new instance automatically, without touching the constructor.
// It documents the shape of the object in one glance and gives a sensible
// starting value.
// The trap is thinking the field is shared -> each instance gets its own copy,
// unlike methods which are shared through the prototype.

// ---- CODE ----
class DownloadTask {
  fileName = "unknown-file";
  retryCount = 0;
  isFinished = false;

  constructor(fileName) {
    this.fileName = fileName;
  }
}

const firstTask = new DownloadTask("report.pdf");
const secondTask = new DownloadTask("photo.png");

firstTask.retryCount = 3;

console.log("first task:", firstTask.fileName, firstTask.retryCount, firstTask.isFinished);
console.log("second task:", secondTask.fileName, secondTask.retryCount, secondTask.isFinished);
console.log("own keys of an instance:", Object.keys(secondTask));

// ---- OUTPUT ----
// first task: report.pdf 3 false
// second task: photo.png 0 false
// own keys of an instance: [ 'fileName', 'retryCount', 'isFinished' ]

// ---- ANSWER ----
// Class body fields are per-instance properties with a default value, created
// automatically for every new object.
