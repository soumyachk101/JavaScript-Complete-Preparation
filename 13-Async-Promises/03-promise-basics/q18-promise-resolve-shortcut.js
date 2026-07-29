/* =============================================================
   13-Async-Promises / 03-promise-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// What does Promise.resolve(value) do and when is it useful?

// ---- EXPLANATION ----
// Promise.resolve(value) builds a promise that is already fulfilled with that value
// - a one-line shortcut for `new Promise(function (resolve) { resolve(value); })`.
// It is useful for cached results, for tests, and for making a function always
// return a promise whether or not it did real async work.
// The trap is thinking "already fulfilled" means the .then runs synchronously - it
// still runs later as a microtask.

// ---- CODE ----
const cachedSettings = { theme: "dark", fontSize: 14 };
const cache = new Map([["settings", cachedSettings]]);

function loadSettings(settingsKey) {
  if (cache.has(settingsKey)) {
    return Promise.resolve(cache.get(settingsKey));
  }
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve({ theme: "light", fontSize: 12 });
    }, 10);
  });
}

loadSettings("settings").then(function (settingsObject) {
  console.log("from cache   :", settingsObject.theme, settingsObject.fontSize);
});

loadSettings("missing").then(function (settingsObject) {
  console.log("from source  :", settingsObject.theme, settingsObject.fontSize);
});

const shortcutPromise = Promise.resolve("plain value");
console.log("is a promise :", shortcutPromise instanceof Promise);
console.log("synchronous line still runs first");

// ---- OUTPUT ----
// is a promise : true
// synchronous line still runs first
// from cache   : dark 14
// from source  : light 12

// ---- ANSWER ----
// Promise.resolve(value) returns a promise already fulfilled with that value, handy
// for cached results and for keeping a function's return type always a promise.
