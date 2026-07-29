/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens when a .then callback returns a plain, non-promise value?

// ---- EXPLANATION ----
// The plain value is automatically wrapped in an already-resolved promise,
// which is why .then always gives you a promise back and never a raw value.
// This is what makes chaining uniform: whether you return 42 or a promise,
// the next link always receives a settled value.
// The trap is trying to read the result of .then synchronously - the call
// returns a promise object, not the string or number you returned.

// ---- CODE ----
const firstPromise = Promise.resolve("raw text");

const secondPromise = firstPromise.then((currentValue) => currentValue.toUpperCase());

console.log("first .then gave us a promise:", secondPromise instanceof Promise);
console.log("reading it synchronously shows:", String(secondPromise));

secondPromise.then((currentValue) => {
  console.log("resolved value of secondPromise:", currentValue);
});

Promise.resolve(10)
  .then((currentValue) => currentValue + 5)
  .then((currentValue) => {
    console.log("plain number travelled down the chain:", currentValue);
    return [currentValue, currentValue * 2];
  })
  .then((currentValue) => {
    console.log("plain array travelled down the chain:", currentValue.join(" and "));
  })
  .catch((caughtError) => {
    console.log("unexpected error:", caughtError.message);
  });

// ---- OUTPUT ----
// first .then gave us a promise: true
// reading it synchronously shows: [object Promise]
// resolved value of secondPromise: RAW TEXT
// plain number travelled down the chain: 15
// plain array travelled down the chain: 15 and 30

// ---- ANSWER ----
// A plain return value is wrapped in a resolved promise, so .then always
// hands back a promise and the next link receives the unwrapped value.
