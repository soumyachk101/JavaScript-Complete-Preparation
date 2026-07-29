/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q06
   ============================================================= */

// ---- QUESTION ----
// Does finally run on the success path as well as the failure path?

// ---- EXPLANATION ----
// finally runs after try, whatever happened: normal completion, a caught
// error, or an error on its way out of the function.
// It is the place for work that must happen in every case, such as closing
// a handle, stopping a spinner or clearing a flag.
// The trap: doing that cleanup at the end of try only, which silently gets
// skipped the moment an error jumps out of the block.

// ---- CODE ----
function importRecords(recordList) {
  let importInProgress = true;
  try {
    if (!Array.isArray(recordList)) {
      throw new TypeError("recordList must be an array");
    }
    console.log("imported records:", recordList.length);
    return recordList.length;
  } catch (error) {
    console.log("import failed:", error.message);
    return 0;
  } finally {
    importInProgress = false;
    console.log("finally: importInProgress reset to", importInProgress);
  }
}

console.log("success path returned:", importRecords(["a", "b", "c"]));
console.log("---");
console.log("failure path returned:", importRecords("not an array"));

// ---- OUTPUT ----
// imported records: 3
// finally: importInProgress reset to false
// success path returned: 3
// ---
// import failed: recordList must be an array
// finally: importInProgress reset to false
// failure path returned: 0

// ---- ANSWER ----
// finally runs on every exit path - success, caught failure or propagating
// failure - which makes it the only reliable place for cleanup.
