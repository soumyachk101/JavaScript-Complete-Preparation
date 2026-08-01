/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q12
   ============================================================= */

// ---- QUESTION ----
// If you wrap a call in try/catch and it schedules a callback that later
// throws, does the surrounding catch block see that error?

// ---- EXPLANATION ----
// try/catch only guards code that runs synchronously, right there in the try
// block. A callback passed to setTimeout, a promise handler, or an event
// listener runs LATER, on its own turn of the event loop, after the try block
// has already finished (successfully, as far as it knows).
// So an error thrown inside that later callback has no surrounding try/catch
// on the call stack anymore - it becomes an uncaught exception instead.
// The trap: "I wrapped the function call in try/catch, so I am safe" is false
// whenever that function's real work happens asynchronously.

// ---- CODE ----
function scheduleRiskyWork(onDone) {
  setTimeout(() => {
    // this callback runs after scheduleRiskyWork already returned,
    // so the try/catch below is no longer on the stack when it throws.
    try {
      throw new Error("boom inside the callback");
    } catch (error) {
      // caught HERE, inside the callback itself, not by the outer try/catch
      onDone(error);
    }
  }, 0);
}

try {
  scheduleRiskyWork((error) => {
    console.log("outer try/catch never sees this catch running");
    console.log("but the callback's OWN try/catch handled it:", error.message);
  });
  console.log("scheduleRiskyWork returned normally, nothing thrown here yet");
} catch (error) {
  console.log("this line never runs, proving the outer catch cannot see it");
}

// ---- OUTPUT ----
// scheduleRiskyWork returned normally, nothing thrown here yet
// outer try/catch never sees this catch running
// but the callback's OWN try/catch handled it: boom inside the callback

// ---- ANSWER ----
// A surrounding try/catch cannot catch an error thrown inside an async
// callback; the callback must catch its own errors, or reject a promise.
