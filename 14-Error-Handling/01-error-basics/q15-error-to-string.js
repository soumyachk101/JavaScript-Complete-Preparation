/* =============================================================
   14-Error-Handling / 01-error-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// What does an error look like when it is turned into a string?

// ---- EXPLANATION ----
// Error.prototype.toString returns "name: message", which is also the first
// line of the stack. Any string context - concatenation, a template literal,
// String() - triggers it, so an error interpolated into text prints compactly
// and safely. What it does not include is any custom property you attached.
// JSON.stringify does the exact opposite: name and message are non-enumerable,
// so it keeps only your custom fields and loses the description entirely.

// ---- CODE ----
const paymentError = new RangeError("amount exceeds the daily limit");
paymentError.limit = 5000;

console.log("toString():", paymentError.toString());
console.log("String()  :", String(paymentError));
console.log("template  :", `failed -> ${paymentError}`);
console.log("custom field is not included?", !paymentError.toString().includes("5000"));
console.log("JSON.stringify:", JSON.stringify(paymentError));
console.log("JSON of a bare error:", JSON.stringify(new Error("gone")));
console.log("matches first stack line?",
  paymentError.stack.split("\n")[0] === paymentError.toString());

// ---- OUTPUT ----
// toString(): RangeError: amount exceeds the daily limit
// String()  : RangeError: amount exceeds the daily limit
// template  : failed -> RangeError: amount exceeds the daily limit
// custom field is not included? true
// JSON.stringify: {"limit":5000}
// JSON of a bare error: {}
// matches first stack line? true

// ---- ANSWER ----
// Stringifying an error gives "name: message" and drops custom fields, while
// JSON.stringify keeps only custom fields and loses the name and message.
