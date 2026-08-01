/* =============================================================
   13-Async-Promises / 08-practice-async / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you process a long list of items in fixed-size batches, running each
// batch in parallel but never more than one batch at a time?

// ---- EXPLANATION ----
// Split the items into chunks of the chosen batch size, then loop over the
// chunks with a plain for-of. Inside each iteration, Promise.all runs that
// one chunk's items in parallel, and the `await` on it stops the loop from
// starting the next chunk until the current one finishes. This caps how many
// items are ever in flight at once without needing a full worker pool.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => setTimeout(() => resolve(valueToResolve), milliseconds));
}

function chunkArray(items, batchSize) {
  const chunks = [];
  for (let index = 0; index < items.length; index += batchSize) {
    chunks.push(items.slice(index, index + batchSize));
  }
  return chunks;
}

async function processInBatches(items, batchSize, processItem) {
  const allResults = [];
  const batches = chunkArray(items, batchSize);

  for (const [batchIndex, batch] of batches.entries()) {
    console.log("batch " + (batchIndex + 1) + " starting:", batch.join(", "));
    const batchResults = await Promise.all(batch.map((item) => processItem(item)));
    allResults.push(...batchResults);
    console.log("batch " + (batchIndex + 1) + " done");
  }

  return allResults;
}

async function main() {
  const items = ["item-1", "item-2", "item-3", "item-4", "item-5"];
  const results = await processInBatches(items, 2, (item) => delay(15, item + ":processed"));
  console.log("all results:", results.join(", "));
}

main();

// ---- OUTPUT ----
// batch 1 starting: item-1, item-2
// batch 1 done
// batch 2 starting: item-3, item-4
// batch 2 done
// batch 3 starting: item-5
// batch 3 done
// all results: item-1:processed, item-2:processed, item-3:processed, item-4:processed, item-5:processed

// ---- ANSWER ----
// Chunk the array, then await Promise.all one chunk at a time so batches run
// in parallel internally but never overlap with each other.
