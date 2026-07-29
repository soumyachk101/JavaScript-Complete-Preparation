/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q02
   ============================================================= */

// ---- QUESTION ----
// What exactly is the value bound to the catch parameter?

// ---- EXPLANATION ----
// The catch parameter is simply whatever value was thrown - nothing more.
// JavaScript lets you throw any value: a string, a number, a plain object,
// or an Error instance. Only an Error gives you .name, .message and a stack.
// The trap: catch (error) does not guarantee that error is an Error, so
// error.message can be undefined if someone threw a string.

// ---- CODE ----
const valuesToThrow = [
  "plain text failure",
  404,
  { code: "E_LIMIT", detail: "too many requests" },
  new RangeError("value out of range"),
];

for (const valueToThrow of valuesToThrow) {
  try {
    throw valueToThrow;
  } catch (caughtValue) {
    console.log(
      "typeof:", typeof caughtValue,
      "| instanceof Error:", caughtValue instanceof Error,
      "| .message:", caughtValue && caughtValue.message
    );
  }
}

try {
  throw "just a string";
} catch (caughtValue) {
  console.log("defensive check, is it an Error?", caughtValue instanceof Error);
  const readableMessage =
    caughtValue instanceof Error ? caughtValue.message : String(caughtValue);
  console.log("normalised message:", readableMessage);
}

// ---- OUTPUT ----
// typeof: string | instanceof Error: false | .message: undefined
// typeof: number | instanceof Error: false | .message: undefined
// typeof: object | instanceof Error: false | .message: undefined
// typeof: object | instanceof Error: true | .message: value out of range
// defensive check, is it an Error? false
// normalised message: just a string

// ---- ANSWER ----
// The catch parameter is the thrown value itself, so it is only an Error
// when the thrower chose to throw an Error - always check before using .message.
