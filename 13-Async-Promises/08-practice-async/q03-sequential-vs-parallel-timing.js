/* =============================================================
   13-Async-Promises / 08-practice-async / Q03
   ============================================================= */

// ---- QUESTION ----
// How much does running four independent async tasks in parallel save compared
// to running them one after another?

// ---- EXPLANATION ----
// Sequential awaits add up: four 120ms tasks take about 480ms because each one
// only starts after the previous resolved. Started together they overlap, so
// the total is about the slowest single task, roughly 120ms.
// The trap is awaiting inside a loop out of habit when the tasks do not depend
// on each other. Only measured booleans are printed here, because raw
// millisecond numbers change between runs.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function loadReport(reportName) {
  await delay(120);
  return reportName + ":ok";
}

const reportNames = ["sales", "traffic", "signups", "churn"];

(async function main() {
  const sequentialStart = Date.now();
  const sequentialResults = [];
  for (const reportName of reportNames) {
    sequentialResults.push(await loadReport(reportName));
  }
  const sequentialMs = Date.now() - sequentialStart;
  console.log("sequential results:", sequentialResults.join(" "));

  const parallelStart = Date.now();
  const parallelResults = await Promise.all(reportNames.map((reportName) => loadReport(reportName)));
  const parallelMs = Date.now() - parallelStart;
  console.log("parallel results  :", parallelResults.join(" "));

  console.log("same results:", sequentialResults.join() === parallelResults.join());
  console.log("parallel finished before sequential:", parallelMs < sequentialMs);
  console.log("parallel at least twice as fast:", parallelMs * 2 < sequentialMs);
})();

// ---- OUTPUT ----

// ---- ANSWER ----
// Independent tasks awaited one by one cost the sum of their delays; started
// together they cost roughly the slowest one.
