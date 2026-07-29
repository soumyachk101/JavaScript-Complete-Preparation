/* =============================================================
   14-Error-Handling / 06-async-errors / Q11
   ============================================================= */

// ---- QUESTION ----
// When several promises passed to Promise.all fail, which error do you get?

// ---- EXPLANATION ----
// Promise.all rejects as soon as the first of its promises rejects, and it
// rejects with that single error only.
// The other promises are not cancelled: they keep running to completion, but
// their results and their later failures are simply thrown away.
// The trap is assuming Promise.all reports every problem. It reports one.
// Use Promise.allSettled when you need to see all of them.

// ---- CODE ----
const delay = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

function uploadFile(fileName, milliseconds, shouldFail) {
  return delay(milliseconds).then(() => {
    console.log("upload work finished for:", fileName);
    if (shouldFail) {
      throw new Error(fileName + " was rejected by the server");
    }
    return fileName + " stored";
  });
}

async function main() {
  try {
    await Promise.all([
      uploadFile("alpha.png", 5, false),
      uploadFile("beta.png", 10, true),
      uploadFile("gamma.png", 15, true),
    ]);
    console.log("this line is never reached");
  } catch (error) {
    console.log("Promise.all rejected with only:", error.message);
  }

  await delay(20);
  console.log("gamma.png failed too, but Promise.all never mentioned it");
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// Promise.all rejects with the first error and discards every other result, so
// later failures in the same batch are lost.
