/* =============================================================
   14-Error-Handling / 01-error-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you pass an error into another function instead of throwing it?

// ---- EXPLANATION ----
// Because an error is just a value, it can be an ordinary function parameter.
// This is exactly what the old Node callback style did with its (error, result)
// signature, and it is still how logging and reporting helpers work today.
// Passing the error keeps the decision about what to do in one place. The trap
// is accepting the parameter and then never checking whether it is null.

// ---- CODE ----
function describeFailure(failure) {
  return `[${failure.name}] ${failure.message}`;
}

function loadRecord(recordId, callback) {
  if (recordId <= 0) {
    callback(new RangeError(`recordId must be positive, received ${recordId}`), null);
    return;
  }
  callback(null, { id: recordId, title: "Introduction" });
}

loadRecord(7, (failure, record) => {
  if (failure) {
    console.log("failed:", describeFailure(failure));
    return;
  }
  console.log("loaded record:", record.id, "-", record.title);
});

loadRecord(-1, (failure, record) => {
  if (failure) {
    console.log("failed:", describeFailure(failure));
    return;
  }
  console.log("loaded record:", record.id);
});

// ---- OUTPUT ----
// loaded record: 7 - Introduction
// failed: [RangeError] recordId must be positive, received -1

// ---- ANSWER ----
// An error can be handed to another function as a normal argument, which is the
// basis of the classic (error, result) callback style.
