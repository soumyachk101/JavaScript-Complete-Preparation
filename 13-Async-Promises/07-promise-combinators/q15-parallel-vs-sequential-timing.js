/* =============================================================
   13-Async-Promises / 07-promise-combinators / Q15
   ============================================================= */

// ---- QUESTION ----
// When three independent requests do not depend on each other, how much time
// does Promise.all save compared to awaiting them one at a time?

// ---- EXPLANATION ----
// Awaiting each request in sequence pays the full cost of every delay added
// together, because each await blocks the next line from starting. Passing the
// same requests to Promise.all lets them all start at once, so the total time
// is roughly the slowest single request instead of the sum of all of them.
// Raw millisecond counts jitter between runs, so this prints stable booleans
// derived from the measured durations instead of the numbers themselves.

// ---- CODE ----
function delay(milliseconds, valueToResolve) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(valueToResolve), milliseconds);
  });
}

function fetchEndpoint(name, milliseconds) {
  return delay(milliseconds, name + ":ok");
}

function buildEndpointCalls() {
  return [
    () => fetchEndpoint("endpoint-a", 30),
    () => fetchEndpoint("endpoint-b", 30),
    () => fetchEndpoint("endpoint-c", 30),
  ];
}

async function main() {
  const sequentialStart = Date.now();
  const sequentialResults = [];
  for (const callEndpoint of buildEndpointCalls()) {
    sequentialResults.push(await callEndpoint());
  }
  const sequentialDuration = Date.now() - sequentialStart;
  console.log("sequential results:", sequentialResults.join(", "));

  const parallelStart = Date.now();
  const parallelResults = await Promise.all(buildEndpointCalls().map((callEndpoint) => callEndpoint()));
  const parallelDuration = Date.now() - parallelStart;
  console.log("parallel results  :", parallelResults.join(", "));

  console.log("same values in both:", sequentialResults.join() === parallelResults.join());
  console.log("parallel faster than sequential:", parallelDuration < sequentialDuration);
  console.log("parallel took less than half the sequential time:", parallelDuration * 2 < sequentialDuration);
}

main();

// ---- OUTPUT ----
// sequential results: endpoint-a:ok, endpoint-b:ok, endpoint-c:ok
// parallel results  : endpoint-a:ok, endpoint-b:ok, endpoint-c:ok
// same values in both: true
// parallel faster than sequential: true
// parallel took less than half the sequential time: true

// ---- ANSWER ----
// Promise.all overlaps independent work so the total cost is the slowest
// single request; sequential awaits pay for every request added together.
