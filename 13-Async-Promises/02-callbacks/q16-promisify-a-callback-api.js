/* =============================================================
   13-Async-Promises / 02-callbacks / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you convert a single error-first callback API into a function that
// returns a promise?

// ---- EXPLANATION ----
// Wrap the call in `new Promise((resolve, reject) => ...)`, pass a callback
// that calls reject(error) when the error argument is truthy and resolve(result)
// otherwise.
// The promise then carries the outcome, so callers use .then/.catch instead of
// nesting.
// The trap: never resolve AND reject in the same branch, and always `return`
// after reject - a promise only settles once but the code after it still runs.

// ---- CODE ----
function delay(milliseconds, delayCallback) {
  setTimeout(delayCallback, milliseconds);
}

function readSettingWithCallback(settingKey, resultCallback) {
  delay(10, function respond() {
    if (settingKey !== "theme") {
      resultCallback(new Error("unknown setting: " + settingKey), undefined);
      return;
    }
    resultCallback(null, "dark");
  });
}

function readSettingAsPromise(settingKey) {
  return new Promise(function executor(resolveSetting, rejectSetting) {
    readSettingWithCallback(settingKey, function onSettingRead(readError, settingValue) {
      if (readError) {
        rejectSetting(readError);
        return;
      }
      resolveSetting(settingValue);
    });
  });
}

readSettingAsPromise("theme")
  .then(function onSuccess(settingValue) {
    console.log("resolved with ->", settingValue);
    return readSettingAsPromise("language");
  })
  .then(function neverReached(settingValue) {
    console.log("this line should not run ->", settingValue);
  })
  .catch(function onFailure(chainError) {
    console.log("rejected with ->", chainError.message);
  })
  .then(function afterCatch() {
    console.log("chain finished without crashing -> true");
  });

console.log("promise chain registered, synchronous code continues");

// ---- OUTPUT ----
// promise chain registered, synchronous code continues
// resolved with -> dark
// rejected with -> unknown setting: language
// chain finished without crashing -> true

// ---- ANSWER ----
// Wrap the callback call in new Promise and map the error-first arguments onto
// reject and resolve, returning early after reject.
