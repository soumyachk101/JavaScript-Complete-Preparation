/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q06
   ============================================================= */

// ---- QUESTION ----
// When synchronous lines and an async callback are mixed, which run first?

// ---- EXPLANATION ----
// All synchronous statements in the current script run first, top to bottom.
// An async callback is only registered during that pass; it cannot run until
// the whole synchronous script has finished and the call stack is empty.
// So a value assigned inside a callback is still undefined right after the
// call. The trap is reading such a value on the very next line.

// ---- CODE ----
let downloadedReport = undefined;

function delay(milliseconds) {
  return new Promise(function scheduleResolve(resolve) {
    setTimeout(resolve, milliseconds);
  });
}

function fetchReport() {
  return delay(10).then(function produceReport() {
    downloadedReport = "quarterly-report";
    console.log("async work finished, report assigned");
    return downloadedReport;
  });
}

console.log("sync line 1: before starting async work");
const reportPromise = fetchReport();
console.log("sync line 2: right after the call, report is:", String(downloadedReport));
console.log("sync line 3: fetchReport returned a Promise:", reportPromise instanceof Promise);

reportPromise.then(function showReport(reportName) {
  console.log("inside then, report is:", reportName);
});

// ---- OUTPUT ----
// sync line 1: before starting async work
// sync line 2: right after the call, report is: undefined
// sync line 3: fetchReport returned a Promise: true
// async work finished, report assigned
// inside then, report is: quarterly-report

// ---- ANSWER ----
// Synchronous code always completes first; async callbacks run afterwards, so
// values they produce are not available on the next line.
