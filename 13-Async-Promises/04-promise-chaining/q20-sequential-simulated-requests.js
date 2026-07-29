/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you run three simulated requests one after another, where each one
// needs the result of the previous one?

// ---- EXPLANATION ----
// Each handler returns the promise for the next request, so the chain waits
// for one request to finish before starting the next.
// Because the value flows down the chain, request two can use whatever
// request one produced, which is the whole point of sequencing.
// The trap is starting all three at once and hoping order is preserved - only
// a returned promise creates a real dependency between the steps.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function sendRequest(endpointName, inputValue) {
  console.log("request started :", endpointName, "| input:", inputValue);
  return delay(15).then(() => {
    const responseValue = endpointName + "-response";
    console.log("request finished:", endpointName, "| output:", responseValue);
    return responseValue;
  });
}

sendRequest("login", "credentials")
  .then((loginResponse) => {
    return sendRequest("profile", loginResponse);
  })
  .then((profileResponse) => {
    return sendRequest("settings", profileResponse);
  })
  .then((settingsResponse) => {
    console.log("final value:", settingsResponse);
    console.log("all three requests ran strictly one after another");
  })
  .catch((caughtError) => {
    console.log("request chain failed:", caughtError.message);
  });

// ---- OUTPUT ----
// request started : login | input: credentials
// request finished: login | output: login-response
// request started : profile | input: login-response
// request finished: profile | output: profile-response
// request started : settings | input: profile-response
// request finished: settings | output: settings-response
// final value: settings-response
// all three requests ran strictly one after another

// ---- ANSWER ----
// Return the promise of each request from the previous .then; the chain then
// waits for each request and feeds its result into the next one.
