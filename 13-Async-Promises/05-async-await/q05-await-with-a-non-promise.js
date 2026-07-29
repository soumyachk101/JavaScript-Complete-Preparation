/* =============================================================
   13-Async-Promises / 05-async-await / Q05
   ============================================================= */

// ---- QUESTION ----
// What happens when you `await` a value that is not a promise?

// ---- EXPLANATION ----
// It is allowed: the value is wrapped with Promise.resolve and you get the value
// back. But the wrapping still costs one microtask turn, so the code after the
// await runs later than the synchronous code that follows the call. The trap is
// assuming `await 5` is free and stays synchronous - it always yields once.

// ---- CODE ----
async function awaitPlainValues() {
  console.log("2. inside async function, before await");
  const numberValue = await 5;
  console.log("4. awaited number   :", numberValue);
  const stringValue = await "already here";
  console.log("5. awaited string   :", stringValue);
  const undefinedValue = await undefined;
  console.log("6. awaited undefined:", undefinedValue);
}

console.log("1. synchronous start");
awaitPlainValues();
console.log("3. synchronous end - it ran before the code after the first await");

// ---- OUTPUT ----
// 1. synchronous start
// 2. inside async function, before await
// 3. synchronous end - it ran before the code after the first await
// 4. awaited number   : 5
// 5. awaited string   : already here
// 6. awaited undefined: undefined

// ---- ANSWER ----
// Awaiting a non-promise returns the value unchanged but still defers the rest of
// the function by one microtask.
