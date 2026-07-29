/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you give a repeating interval a reliable stop condition?

// ---- EXPLANATION ----
// Keep the handle returned by setInterval in a variable the callback can see,
// then check a clear stop condition on every tick and call clearInterval as
// soon as it is met. Counting down a queue of work is the usual pattern.
// Clearing twice is harmless, but never clearing leaks a live timer. The trap
// is putting the stop check outside the callback, where it runs only once.

// ---- CODE ----
const pendingJobs = ["resize-image", "send-email", "write-log"];
let processedJobCount = 0;

const jobIntervalHandle = setInterval(function processNextJob() {
  if (pendingJobs.length === 0) {
    clearInterval(jobIntervalHandle);
    console.log("queue empty -> interval cleared");
    console.log("jobs processed:", processedJobCount);
    console.log("all jobs handled:", processedJobCount === 3);
    return;
  }

  const currentJob = pendingJobs.shift();
  processedJobCount += 1;
  console.log("processing job: " + currentJob);
}, 20);

console.log("job runner started with " + pendingJobs.length + " jobs");

// ---- OUTPUT ----
// job runner started with 3 jobs
// processing job: resize-image
// processing job: send-email
// processing job: write-log
// queue empty -> interval cleared
// jobs processed: 3
// all jobs handled: true

// ---- ANSWER ----
// Store the handle, test the stop condition inside the callback, and call
// clearInterval there - that is what guarantees the timer ends.
