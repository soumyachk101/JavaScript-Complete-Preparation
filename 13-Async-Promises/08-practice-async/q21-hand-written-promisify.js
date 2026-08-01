/* =============================================================
   13-Async-Promises / 08-practice-async / Q21
   ============================================================= */

// ---- QUESTION ----
// Without reaching for Node's built-in util.promisify, how would you write a
// generic helper that turns any (args..., callback) function into one that
// returns a Promise?

// ---- EXPLANATION ----
// The Node callback convention is always "error first": the callback receives
// (error, result). A generic promisify helper just needs to call the original
// function with all the given arguments plus one extra callback that rejects
// when error is truthy and resolves with result otherwise. Writing this once
// means every legacy callback-based function can be promoted to async/await
// without touching its original implementation.

// ---- CODE ----
function readConfigCallbackStyle(path, callback) {
  setTimeout(() => {
    if (path === "") {
      return callback(new Error("path must not be empty"));
    }
    callback(null, { path, contents: "config-data" });
  }, 15);
}

function promisify(nodeStyleFn) {
  return function promisified(...args) {
    return new Promise((resolve, reject) => {
      nodeStyleFn(...args, (error, result) => {
        if (error) reject(error);
        else resolve(result);
      });
    });
  };
}

const readConfig = promisify(readConfigCallbackStyle);

async function main() {
  const config = await readConfig("app.json");
  console.log("loaded config:", JSON.stringify(config));

  try {
    await readConfig("");
  } catch (caughtError) {
    console.log("caught error:", caughtError.message);
  }
}

main();

// ---- OUTPUT ----
// loaded config: {"path":"app.json","contents":"config-data"}
// caught error: path must not be empty

// ---- ANSWER ----
// Wrap the callback-style function once in a Promise executor that rejects on
// a truthy error argument and resolves with the result otherwise.
