/* =============================================================
   13-Async-Promises / 05-async-await / Q09
   ============================================================= */

// ---- QUESTION ----
// What happens when an async function throws instead of returning?

// ---- EXPLANATION ----
// A `throw` inside an async function does not propagate to the caller as a
// synchronous exception. It becomes a rejected promise, so the caller must use
// .catch or await inside try/catch. The trap is wrapping the call itself in a
// plain try/catch without awaiting - the try block finishes before the rejection
// exists, so nothing is caught.

// ---- CODE ----
async function parsePort(rawPort) {
  const parsedPort = Number(rawPort);
  if (!Number.isInteger(parsedPort)) {
    throw new Error("port must be an integer, got " + rawPort);
  }
  return parsedPort;
}

// Wrong: the try block finishes before the promise rejects.
try {
  parsePort("abc").catch(function (ignoredError) {
    console.log("3. the rejection arrives later, handled by .catch");
  });
  console.log("1. plain try block finished without catching anything");
} catch (unreachableError) {
  console.log("this line never runs");
}

// Right: await inside try/catch.
async function parseSafely() {
  try {
    await parsePort("abc");
  } catch (parseError) {
    console.log("4. caught by await + try/catch:", parseError.message);
  }
  console.log("5. good value:", await parsePort("8080"));
}

parseSafely();
console.log("2. synchronous code continues");

// ---- OUTPUT ----
// 1. plain try block finished without catching anything
// 2. synchronous code continues
// 3. the rejection arrives later, handled by .catch
// 4. caught by await + try/catch: port must be an integer, got abc
// 5. good value: 8080

// ---- ANSWER ----
// Throwing inside an async function produces a rejected promise, so it must be
// handled with .catch or with await inside try/catch.
