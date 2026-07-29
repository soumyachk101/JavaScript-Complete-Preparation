/* =============================================================
   14-Error-Handling / 06-async-errors / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does a try/catch around setTimeout not catch an error thrown inside the
// callback, and how do you fix it?

// ---- EXPLANATION ----
// setTimeout only schedules the callback and returns immediately, so the try
// block finishes long before the callback runs.
// By the time the callback executes the try/catch is gone from the call stack,
// so a throw there is uncaught and would crash the process.
// The fix is simple: put the try/catch inside the callback itself, where the
// risky code actually runs.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

async function main() {
  let outerCatchRan = false;

  try {
    setTimeout(() => {
      try {
        throw new Error("timer callback failed");
      } catch (error) {
        console.log("the fix: try/catch inside the callback caught:", error.message);
      }
    }, 10);
    console.log("the try block finished before the timer ever fired");
  } catch (error) {
    outerCatchRan = true;
    console.log("outer catch ran:", error.message);
  }

  await delay(30);
  console.log("did the outer catch ever run?", outerCatchRan);
  console.log("without the inner try/catch the throw would be uncaught");
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// The surrounding try/catch has already exited when the timer fires, so the only
// working guard is a try/catch written inside the setTimeout callback.
