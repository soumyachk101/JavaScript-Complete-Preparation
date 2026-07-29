/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you catch a rejected promise when you use await?

// ---- EXPLANATION ----
// await turns a rejection back into a thrown error, so an ordinary try/catch
// block around the await catches it exactly like a synchronous throw.
// The catch block receives the same Error object a .catch() callback would.
// Code after the failing await inside the try block is skipped, so never
// assume the next line ran; put the recovery work inside catch instead.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function loadUserRecord(userId) {
  await delay(10);
  if (userId !== 1) {
    throw new Error("user " + userId + " not found");
  }
  return { userId: 1, userName: "Ada" };
}

(async function main() {
  try {
    const goodRecord = await loadUserRecord(1);
    console.log("loaded user:", goodRecord.userName);
  } catch (error) {
    console.log("this should not run:", error.message);
  }

  try {
    const missingRecord = await loadUserRecord(99);
    console.log("line after failing await ran:", missingRecord);
  } catch (error) {
    console.log("caught with try/catch:", error.message);
  }

  console.log("main finished normally:", true);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// await rethrows a rejection as a normal error, so try/catch around the await
// handles it and the rest of the try block is skipped.
