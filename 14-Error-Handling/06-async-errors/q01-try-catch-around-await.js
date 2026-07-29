/* =============================================================
   14-Error-Handling / 06-async-errors / Q01
   ============================================================= */

// ---- QUESTION ----
// How does a try/catch around an await catch a rejected promise?

// ---- EXPLANATION ----
// await unwraps a promise: on success it gives you the value, on failure it
// throws the rejection reason right where the await sits.
// Because it throws like normal code, an ordinary try/catch around the await
// catches it, and error.name / error.message describe what went wrong.
// The trap: the try/catch only protects the awaits written inside it.

// ---- CODE ----
function loadUserName(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("user service is down"));
      } else {
        resolve("Ada");
      }
    }, 10);
  });
}

async function showUserName(shouldFail) {
  try {
    const userName = await loadUserName(shouldFail);
    console.log("await produced a value:", userName);
  } catch (error) {
    console.log("await threw, catch handled it:", error.name);
    console.log("message was:", error.message);
  }
}

async function main() {
  await showUserName(false);
  await showUserName(true);
  console.log("main finished normally");
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// await turns a rejection into a thrown error, so a plain try/catch around the
// await handles it exactly like a synchronous failure.
