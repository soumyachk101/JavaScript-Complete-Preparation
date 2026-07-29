/* =============================================================
   05-Loops / 04-break-continue / Q18
   ============================================================= */

// ---- QUESTION ----
// If break runs inside a try block, does the finally block still run?

// ---- EXPLANATION ----
// Yes. finally is guaranteed to run when control leaves the try block for any
// reason at all, including break, continue, return, and thrown errors.
// The engine runs the finally code first and only then performs the break, so
// cleanup written in finally is never skipped.
// Real-world use: closing a connection or releasing a lock even when a loop is
// cut short by break.

// ---- CODE ----
const fileNameList = ["report.txt", "corrupt.txt", "notes.txt"];

for (const currentFileName of fileNameList) {
  try {
    console.log("opening:", currentFileName);
    if (currentFileName === "corrupt.txt") {
      console.log("file is corrupt, stopping the loop");
      break;
    }
    console.log("reading:", currentFileName);
  } finally {
    console.log("closing:", currentFileName);
  }
}

console.log("loop is over");

// ---- OUTPUT ----
// opening: report.txt
// reading: report.txt
// closing: report.txt
// opening: corrupt.txt
// file is corrupt, stopping the loop
// closing: corrupt.txt
// loop is over

// ---- ANSWER ----
// Yes, finally always runs before the break takes effect, so cleanup code is
// never skipped.
