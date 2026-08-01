/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q21
   ============================================================= */

// ---- QUESTION ----
// Why is repeatedly spreading into a new array inside a loop, e.g.
// result = [...result, item] on every iteration, slow, and what should you
// do instead?

// ---- EXPLANATION ----
// [...result, item] copies every element of result into a new array before
// adding item. Doing that once per loop iteration means the total work is
// 1 + 2 + 3 + ... + n copies, which is O(n^2) - it gets noticeably slow as n
// grows into the tens of thousands. result.push(item) instead grows the same
// array in place in O(1) amortized time per call, so the whole loop stays
// O(n). If you truly need a new array at the end, build with push and spread
// only once when the loop is done, or spread all sources in a single literal.

// ---- CODE ----
// Raw timings are noisy from run to run, so instead of printing exact
// milliseconds this compares the two approaches directly and prints stable
// pass/fail facts - the point (quadratic vs linear) survives either way.
const itemCount = 20000;
const sourceItems = Array.from({ length: itemCount }, (_, index) => index);

const spreadStartTime = Date.now();
let resultWithSpread = [];
for (const item of sourceItems) {
  resultWithSpread = [...resultWithSpread, item]; // ponytail: quadratic, fine only for small n
}
const spreadDurationMs = Date.now() - spreadStartTime;

const pushStartTime = Date.now();
const resultWithPush = [];
for (const item of sourceItems) {
  resultWithPush.push(item);
}
const pushDurationMs = Date.now() - pushStartTime;

console.log("both results have same length?", resultWithSpread.length === resultWithPush.length);
console.log("both results are equal?", resultWithSpread.every((value, index) => value === resultWithPush[index]));
console.log("spread-in-loop slower than push-in-loop?", spreadDurationMs > pushDurationMs);
console.log("push-in-loop finished in under 100ms?", pushDurationMs < 100);

// ---- OUTPUT ----
// both results have same length? true
// both results are equal? true
// spread-in-loop slower than push-in-loop? true
// push-in-loop finished in under 100ms? true

// ---- ANSWER ----
// Spreading into a new array every iteration re-copies the growing array each
// time (O(n^2) total); push() grows the array in place instead (O(n) total).
