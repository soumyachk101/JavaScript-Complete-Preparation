/* =============================================================
   13-Async-Promises / 05-async-await / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you await several independent operations at the same time?

// ---- EXPLANATION ----
// Start every operation first so all of them are already running, then await
// them - either by awaiting the stored promises one by one or by awaiting
// Promise.all of the list. The work overlaps because a promise begins as soon as
// it is created, not when it is awaited. The trap is awaiting each call inline,
// which starts the next one only after the previous finished.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

async function loadDashboard() {
  // Both requests are started here, before any await.
  const profilePromise = delay(60, "profile loaded");
  const settingsPromise = delay(60, "settings loaded");
  console.log("both requests started, neither awaited yet");

  const [profileResult, settingsResult] = await Promise.all([
    profilePromise,
    settingsPromise,
  ]);

  console.log("first result :", profileResult);
  console.log("second result:", settingsResult);
  return "dashboard ready";
}

loadDashboard().then(function (statusMessage) {
  console.log("final status :", statusMessage);
});

// ---- OUTPUT ----
// both requests started, neither awaited yet
// first result : profile loaded
// second result: settings loaded
// final status : dashboard ready

// ---- ANSWER ----
// Create the promises first, then await them together with Promise.all, so the
// operations overlap instead of queueing.
