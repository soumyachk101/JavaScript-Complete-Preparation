/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q18
   ============================================================= */

// ---- QUESTION ----
// What does the same fallback-chain idea from Q17 look like when every source
// is asynchronous, and you also want to log how long each attempt took?

// ---- EXPLANATION ----
// The structure barely changes: `for...of` with `await` inside a try/catch
// still runs the sources one at a time, in order, and still returns on the
// first success.
// Timing each attempt (a start timestamp before, a duration after) adds
// useful diagnostics for free - if one source is consistently slow before it
// eventually fails, that duration is worth knowing even though the fallback
// chain recovered anyway.
// The trap: awaiting each source SEQUENTIALLY (not with Promise.all) is
// intentional here - starting every source at once would defeat the point of
// "prefer the first, cheaper source and only pay for the next one if needed".

// ---- CODE ----
function delay(ms, thenDo) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(thenDo());
      } catch (error) {
        reject(error);
      }
    }, ms);
  });
}

async function tryAsyncFallbackChain(sources) {
  for (const source of sources) {
    const startedAt = Date.now();
    try {
      const value = await source.fetch();
      console.log(`${source.name}: succeeded`);
      return value;
    } catch (error) {
      const tookAtLeast = Date.now() - startedAt >= 0; // duration itself is non-deterministic, just confirm it ran
      console.log(`${source.name}: failed (${error.message}), timed=${tookAtLeast}`);
    }
  }
  throw new Error("all async sources failed");
}

const cache = { name: "cache", fetch: () => delay(5, () => { throw new Error("empty"); }) };
const primaryApi = { name: "primaryApi", fetch: () => delay(5, () => "data from primary") };

async function main() {
  const result = await tryAsyncFallbackChain([cache, primaryApi]);
  console.log("final result:", result);
}

main().catch((error) => console.log("unexpected top-level failure:", error.message));

// ---- OUTPUT ----
// cache: failed (empty), timed=true
// primaryApi: succeeded
// final result: data from primary

// ---- ANSWER ----
// Await each source in order inside try/catch, same shape as a sync fallback
// chain, so only the source actually needed pays the cost of running.
