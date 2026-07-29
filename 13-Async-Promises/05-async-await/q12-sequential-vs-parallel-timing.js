/* =============================================================
   13-Async-Promises / 05-async-await / Q12
   ============================================================= */

// ---- QUESTION ----
// How much difference does awaiting in parallel instead of in sequence make?

// ---- EXPLANATION ----
// Three independent 120 ms tasks awaited one after another take about 360 ms,
// because each await blocks the next call from starting. Started together they
// overlap and finish in about 120 ms - the duration of the slowest one. The trap
// is writing the sequential version by habit even when nothing depends on the
// previous result.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

async function runSequentially() {
  const startedAt = Date.now();
  await delay(120, "one");
  await delay(120, "two");
  await delay(120, "three");
  return Date.now() - startedAt;
}

async function runInParallel() {
  const startedAt = Date.now();
  await Promise.all([delay(120, "one"), delay(120, "two"), delay(120, "three")]);
  return Date.now() - startedAt;
}

async function compareStrategies() {
  const sequentialMilliseconds = await runSequentially();
  const parallelMilliseconds = await runInParallel();

  console.log("parallel finished before sequential:", parallelMilliseconds < sequentialMilliseconds);
  console.log("sequential took roughly three tasks:", sequentialMilliseconds > 300);
  console.log("parallel took roughly one task     :", parallelMilliseconds < 250);
}

compareStrategies();

// ---- OUTPUT ----
// parallel finished before sequential: true
// sequential took roughly three tasks: true
// parallel took roughly one task     : true

// ---- ANSWER ----
// Sequential awaits add up the waits; parallel awaits overlap them, so the total
// is the slowest task rather than the sum.
