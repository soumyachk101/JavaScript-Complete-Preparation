/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q06
   ============================================================= */

// ---- QUESTION ----
// Why is .then(onSuccess).catch(onError) safer than
// .then(onSuccess, onError)?

// ---- EXPLANATION ----
// The two-argument form registers both handlers on the same step, so onError
// only sees rejections coming from above it - never an error thrown by
// onSuccess sitting right beside it.
// The separate .catch() is a later step in the chain, so it catches both the
// upstream rejection and any error thrown by the success handler.
// The trap is a silent failure: with the two-argument form a broken success
// handler produces a rejection nobody in the chain handles.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function loadSettings() {
  return delay(10).then(() => ({ themeName: null }));
}

loadSettings()
  .then(
    (settings) => settings.themeName.toUpperCase(),
    (error) => console.log("two-argument handler never sees this:", error.message)
  )
  .catch((error) => console.log("outer catch had to rescue it:", error instanceof TypeError));

loadSettings()
  .then((settings) => settings.themeName.toUpperCase())
  .catch((error) => console.log("separate catch sees the same bug:", error instanceof TypeError))
  .then(() => console.log("separate catch pattern is safer:", true));

// ---- OUTPUT ----

// ---- ANSWER ----
// .then(onSuccess, onError) cannot catch errors thrown by onSuccess, while a
// separate .catch() placed after it catches upstream and handler errors alike.
