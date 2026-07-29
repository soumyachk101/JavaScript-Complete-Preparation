/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q22
   ============================================================= */

// ---- QUESTION ----
// In a nested try/catch/finally where the inner catch rethrows, what is the
// exact order in which the blocks run?

// ---- EXPLANATION ----
// Work outwards. The inner catch handles the error first, then the inner
// finally runs, and only then does the rethrown error reach the outer catch.
// The outer finally is last, after the outer catch has decided the result.
// So a rethrow does not skip the inner finally: cleanup at every level still
// happens, in inner to outer order, before the caller sees anything.

// ---- CODE ----
const executionOrder = [];

function processBatch(batchName) {
  executionOrder.push("enter " + batchName);
  try {
    try {
      if (batchName === "bad-batch") {
        throw new Error("record 3 is invalid");
      }
      executionOrder.push("inner try succeeded");
      return "processed " + batchName;
    } catch (innerError) {
      executionOrder.push("inner catch: " + innerError.message);
      throw new Error("batch failed: " + batchName, { cause: innerError });
    } finally {
      executionOrder.push("inner finally");
    }
  } catch (outerError) {
    executionOrder.push("outer catch: " + outerError.message);
    executionOrder.push("original cause: " + outerError.cause.message);
    return "fallback for " + batchName;
  } finally {
    executionOrder.push("outer finally");
  }
}

console.log("good result:", processBatch("good-batch"));
console.log("bad result :", processBatch("bad-batch"));
console.log("execution order:");
for (const step of executionOrder) {
  console.log("  " + step);
}

// ---- OUTPUT ----
// good result: processed good-batch
// bad result : fallback for bad-batch
// execution order:
//   enter good-batch
//   inner try succeeded
//   inner finally
//   outer finally
//   enter bad-batch
//   inner catch: record 3 is invalid
//   inner finally
//   outer catch: batch failed: bad-batch
//   original cause: record 3 is invalid
//   outer finally

// ---- ANSWER ----
// A rethrown error still runs the inner finally before the outer catch sees
// it, and the outer finally always runs last.
