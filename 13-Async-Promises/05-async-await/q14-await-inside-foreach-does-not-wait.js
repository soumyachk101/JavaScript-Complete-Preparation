/* =============================================================
   13-Async-Promises / 05-async-await / Q14
   ============================================================= */

// ---- QUESTION ----
// Why does `await` inside forEach fail to make the loop wait?

// ---- EXPLANATION ----
// forEach calls your callback for every element and ignores whatever the callback
// returns. When the callback is async it returns a promise, forEach throws it
// away and moves on immediately, so the "after the loop" line runs before any
// iteration has finished. The fix is a for-of loop for sequential work, or
// Promise.all over a map for parallel work.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

async function brokenWithForEach(itemNames) {
  itemNames.forEach(async function (itemName) {
    await delay(20);
    console.log("forEach finished:", itemName);
  });
  console.log("forEach: line after the loop (ran too early)");
}

async function fixedWithForOf(itemNames) {
  for (const itemName of itemNames) {
    await delay(20);
    console.log("for-of finished :", itemName);
  }
  console.log("for-of : line after the loop (ran at the right time)");
}

async function runBothVersions() {
  await brokenWithForEach(["alpha", "beta"]);
  await delay(80);
  console.log("---");
  await fixedWithForOf(["alpha", "beta"]);
}

runBothVersions();

// ---- OUTPUT ----
// forEach: line after the loop (ran too early)
// forEach finished: alpha
// forEach finished: beta
// ---
// for-of finished : alpha
// for-of finished : beta
// for-of : line after the loop (ran at the right time)

// ---- ANSWER ----
// forEach discards the promise its async callback returns, so it never waits; use
// for-of instead.
