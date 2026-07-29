/* =============================================================
   05-Loops / 04-break-continue / Q22
   ============================================================= */

// ---- QUESTION ----
// Practice: validate a list of records, skipping bad rows and stopping on a
// fatal one.

// ---- EXPLANATION ----
// This puts both keywords to work in one loop. A recoverable problem such as a
// missing name only affects that one row, so continue skips it and the job
// carries on. A fatal problem such as a corrupted row means nothing after it can
// be trusted, so break ends the loop right there.
// Choosing between them is a business decision, not a syntax one: ask whether
// the remaining rows are still worth reading.
// Real-world use: importing a data file where one broken row ends the import.

// ---- CODE ----
const importRowList = [
  { employeeName: "Ravi", salary: 42000 },
  { employeeName: "", salary: 38000 },
  { employeeName: "Meera", salary: -5 },
  { employeeName: "Arjun", salary: 51000 },
  { employeeName: "CORRUPT", salary: null },
  { employeeName: "Sana", salary: 47000 },
];

const acceptedRowList = [];
let skippedCount = 0;
let stoppedEarly = false;

for (const currentRow of importRowList) {
  if (currentRow.salary === null) {
    console.log("fatal row found, stopping the import");
    stoppedEarly = true;
    break;
  }
  if (currentRow.employeeName === "") {
    console.log("skipping row with no name");
    skippedCount++;
    continue;
  }
  if (currentRow.salary < 0) {
    console.log("skipping row with negative salary:", currentRow.employeeName);
    skippedCount++;
    continue;
  }

  acceptedRowList.push(currentRow.employeeName);
  console.log("accepted:", currentRow.employeeName);
}

console.log("accepted rows:", acceptedRowList);
console.log("skipped rows:", skippedCount);
console.log("stopped early:", stoppedEarly);

// ---- OUTPUT ----
// accepted: Ravi
// skipping row with no name
// skipping row with negative salary: Meera
// accepted: Arjun
// fatal row found, stopping the import
// accepted rows: [ 'Ravi', 'Arjun' ]
// skipped rows: 2
// stopped early: true

// ---- ANSWER ----
// Use continue for problems that affect only one row, and break for a fatal
// problem that makes the rest of the data untrustworthy.
