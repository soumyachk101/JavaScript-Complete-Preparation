/* =============================================================
   14-Error-Handling / 07-defensive-code / Q16
   ============================================================= */

// ---- QUESTION ----
// How do default parameter values reduce the amount of defensive checking a
// function needs to do, and where do they NOT help?

// ---- EXPLANATION ----
// `function fn(options = {})` gives `options` a sensible empty object whenever
// the caller passes nothing (or `undefined`) at all, so the rest of the
// function can safely destructure it without a separate "is options missing"
// check.
// Default parameters only trigger for `undefined` specifically - passing
// `null` on purpose still slips through as `null`, so a default value is not
// a substitute for validating a value that was explicitly provided but wrong.
// The trap: `function fn(options = {})` looks like it protects against a
// caller passing `null`, but `fn(null)` still gives you `options === null`.

// ---- CODE ----
function createNotification(message, { urgent = false, channel = "email" } = {}) {
  return { message, urgent, channel };
}

console.log(createNotification("server is down"));
console.log(createNotification("disk almost full", { urgent: true }));
console.log(createNotification("weekly digest", { channel: "sms", urgent: false }));

try {
  createNotification("this will crash", null); // default does not cover explicit null
} catch (error) {
  console.log("caught:", error.constructor.name, "-", error.message);
}

// ---- OUTPUT ----
// { message: 'server is down', urgent: false, channel: 'email' }
// { message: 'disk almost full', urgent: true, channel: 'email' }
// { message: 'weekly digest', urgent: false, channel: 'sms' }
// caught: TypeError - Cannot read properties of null (reading 'urgent')

// ---- ANSWER ----
// Default parameters cover a missing (undefined) argument, but an explicit
// null still gets through - defaults are not a replacement for validation.
