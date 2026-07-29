/* =============================================================
   14-Error-Handling / 06-async-errors / Q18
   ============================================================= */

// ---- QUESTION ----
// How does try/catch/finally around an await guarantee cleanup in an async
// function?

// ---- EXPLANATION ----
// The finally block of an async function runs after the awaited work settles,
// on the success path and on the failure path alike.
// It even runs when the try block returns a value: the return is held back
// until finally has finished.
// That makes it the right place to release a handle, a lock or a timer.
// The trap is returning from inside finally, which overrides the real result.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

async function readSetting(shouldFail) {
  let handleIsOpen = false;
  try {
    handleIsOpen = true;
    console.log("file handle opened");
    await delay(5);
    if (shouldFail) {
      throw new Error("settings file is corrupted");
    }
    return "theme=dark";
  } catch (error) {
    console.log("catch handled:", error.message);
    return "theme=default";
  } finally {
    handleIsOpen = false;
    console.log("finally ran, handle still open?", handleIsOpen);
  }
}

async function main() {
  console.log("success path result:", await readSetting(false));
  console.log("---");
  console.log("failure path result:", await readSetting(true));
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// finally runs after the awaited work on both paths, even before a return is
// delivered, so cleanup happens exactly once whatever the outcome.
