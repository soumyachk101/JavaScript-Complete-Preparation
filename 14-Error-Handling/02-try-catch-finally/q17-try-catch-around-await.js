/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you handle a rejected promise with try/catch?

// ---- EXPLANATION ----
// await turns a rejection back into a thrown error, so a normal try/catch
// around the await handles asynchronous failures exactly like synchronous ones.
// finally works too, and runs after the awaited operation settles.
// One try block can wrap several awaits; the first rejection jumps to catch
// and the later awaits are skipped, just like synchronous statements.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function loadProfile(userId) {
  await delay(5);
  if (userId !== "u-1") {
    throw new Error("profile not found: " + userId);
  }
  return { userId, displayName: "Ada" };
}

async function main() {
  try {
    const firstProfile = await loadProfile("u-1");
    console.log("loaded:", firstProfile.displayName);

    const secondProfile = await loadProfile("u-9");
    console.log("never reached:", secondProfile.displayName);
  } catch (error) {
    console.log("caught the rejection:", error.message);
  } finally {
    console.log("finally works with await as well");
  }

  console.log("async function continues after the try/catch");
}

main();

// ---- OUTPUT ----
// loaded: Ada
// caught the rejection: profile not found: u-9
// finally works with await as well
// async function continues after the try/catch

// ---- ANSWER ----
// await rethrows a rejection as a normal error, so try/catch/finally around
// the await is the standard way to handle async failures.
