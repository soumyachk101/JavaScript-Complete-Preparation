/* =============================================================
   13-Async-Promises / 05-async-await / Q20
   ============================================================= */

// ---- QUESTION ----
// What happens if you use `await` inside a function that is not marked async?

// ---- EXPLANATION ----
// It is a SyntaxError, caught before the code ever runs, because `await` is only
// a keyword inside an async function. Outside one it is just an identifier, so
// `await somePromise` parses as two expressions with no operator between them.
// The trap is adding an `await` deep inside a nested plain callback and forgetting
// to mark that inner function async as well.

// ---- CODE ----
function delay(milliseconds, value) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(value);
    }, milliseconds);
  });
}

// eval keeps the bad syntax out of this file's own parse step.
try {
  eval("function plainFunction() { const result = await delay(1, 'x'); }");
} catch (parseProblem) {
  console.log("error name   :", parseProblem.name);
  console.log("await needs an async function around it:", parseProblem instanceof SyntaxError);
}

// The same body works once the function is marked async.
async function asyncFunction() {
  const result = await delay(10, "value from an async function");
  console.log("fixed version:", result);
}

asyncFunction();

// ---- OUTPUT ----
// error name   : SyntaxError
// await needs an async function around it: true
// fixed version: value from an async function

// ---- ANSWER ----
// `await` outside an async function is a SyntaxError; mark the enclosing function
// (including nested callbacks) as async.
