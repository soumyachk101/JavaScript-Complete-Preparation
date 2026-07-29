/* =============================================================
   13-Async-Promises / 05-async-await / Q23
   ============================================================= */

// ---- QUESTION ----
// Why does an async callback passed to filter keep every element?

// ---- EXPLANATION ----
// filter checks whether the callback's return value is truthy. An async callback
// always returns a promise, and every promise object is truthy, so every element
// passes the test regardless of the real answer. The fix is to compute the async
// decisions first with Promise.all over a map, then filter synchronously using
// those results.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

const userNames = ["ada", "grace", "linus"];

async function isUserActive(userName) {
  await delay(10);
  return userName !== "linus";
}

async function compareBothApproaches() {
  const brokenResult = userNames.filter(async function (userName) {
    return await isUserActive(userName);
  });
  console.log("broken filter kept:", brokenResult.join(", "));
  console.log("because a promise is always truthy:", Boolean(Promise.resolve(false)));

  const activeFlags = await Promise.all(userNames.map(isUserActive));
  const fixedResult = userNames.filter(function (userName, userIndex) {
    return activeFlags[userIndex];
  });
  console.log("fixed filter kept :", fixedResult.join(", "));
}

compareBothApproaches();

// ---- OUTPUT ----
// broken filter kept: ada, grace, linus
// because a promise is always truthy: true
// fixed filter kept : ada, grace

// ---- ANSWER ----
// An async callback returns a truthy promise, so filter keeps everything; resolve
// the flags with Promise.all first, then filter synchronously.
