/* =============================================================
   14-Error-Handling / 06-async-errors / Q09
   ============================================================= */

// ---- QUESTION ----
// Why does "return somePromise" inside a try block skip the catch, while
// "return await somePromise" does not?

// ---- EXPLANATION ----
// A plain return hands the promise straight to the caller and leaves the
// function, so the try block is already finished when that promise rejects.
// The local catch therefore never sees the failure and the caller gets it.
// return await keeps the function alive until the promise settles, so a
// rejection is thrown while the try block is still active and the catch runs.
// Use return await whenever you want to handle the error locally.

// ---- CODE ----
async function loadRecord(recordId) {
  throw new Error("record missing: " + recordId);
}

async function withoutAwait() {
  try {
    return loadRecord("R-1");
  } catch (error) {
    console.log("withoutAwait catch (never runs):", error.message);
    return "recovered";
  }
}

async function withAwait() {
  try {
    return await loadRecord("R-2");
  } catch (error) {
    console.log("withAwait catch handled:", error.message);
    return "recovered";
  }
}

async function main() {
  try {
    const value = await withoutAwait();
    console.log("withoutAwait returned:", value);
  } catch (error) {
    console.log("the rejection escaped to the caller:", error.message);
  }

  console.log("withAwait returned:", await withAwait());
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// return leaves the try block before the promise settles, so only return await
// keeps the local catch in play.
