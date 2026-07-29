/* =============================================================
   13-Async-Promises / 05-async-await / Q24
   ============================================================= */

// ---- QUESTION ----
// If one awaited step in a loop fails, what happens to the remaining steps?

// ---- EXPLANATION ----
// A rejection at an `await` throws at that exact line, so the loop stops there and
// control jumps to the nearest catch - the later items are never processed. If you
// want the loop to continue, put the try/catch inside the loop body so each item
// handles its own failure. The trap is a single try/catch around the whole loop
// when you actually wanted per-item resilience.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

async function uploadFile(fileName) {
  await delay(15);
  if (fileName === "corrupt.bin") {
    throw new Error("cannot upload " + fileName);
  }
  return fileName + " uploaded";
}

const fileNames = ["notes.txt", "corrupt.bin", "photo.png"];

async function stopOnFirstFailure() {
  console.log("-- one try/catch around the whole loop --");
  try {
    for (const fileName of fileNames) {
      console.log(await uploadFile(fileName));
    }
  } catch (uploadError) {
    console.log("loop stopped:", uploadError.message);
  }
}

async function continueAfterFailure() {
  console.log("-- try/catch inside the loop --");
  for (const fileName of fileNames) {
    try {
      console.log(await uploadFile(fileName));
    } catch (uploadError) {
      console.log("skipped   :", uploadError.message);
    }
  }
  console.log("every file was attempted:", true);
}

async function runBothStrategies() {
  await stopOnFirstFailure();
  await continueAfterFailure();
}

runBothStrategies();

// ---- OUTPUT ----
// -- one try/catch around the whole loop --
// notes.txt uploaded
// loop stopped: cannot upload corrupt.bin
// -- try/catch inside the loop --
// notes.txt uploaded
// skipped   : cannot upload corrupt.bin
// photo.png uploaded
// every file was attempted: true

// ---- ANSWER ----
// A failed await aborts the whole loop; move the try/catch inside the loop body
// when each item should be able to fail on its own.
