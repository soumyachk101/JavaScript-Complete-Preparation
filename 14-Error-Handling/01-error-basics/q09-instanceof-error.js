/* =============================================================
   14-Error-Handling / 01-error-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you check that a caught value really is an Error?

// ---- EXPLANATION ----
// instanceof Error walks the prototype chain, so it is true for Error and for
// every built-in subclass such as TypeError or RangeError. It is false for the
// things people carelessly throw - strings, numbers, plain objects. Since catch
// receives whatever was thrown, a defensive handler should test this before
// touching .message. The trap is calling caught.message on a thrown string,
// which silently gives undefined instead of failing.

// ---- CODE ----
const thrownValues = [
  new Error("a real error"),
  new TypeError("a built-in subclass"),
  "just a string",
  { message: "a plain object pretending" },
  404,
];

for (const thrownValue of thrownValues) {
  const isRealError = thrownValue instanceof Error;
  const describedAs = isRealError ? thrownValue.name : typeof thrownValue;
  console.log("value type:", describedAs, "| instanceof Error:", isRealError);
}

const fakeError = { message: "pretending" };
console.log("fake .message reads fine:", fakeError.message);
console.log("but it has no name:", fakeError.name);

// ---- OUTPUT ----
// value type: Error | instanceof Error: true
// value type: TypeError | instanceof Error: true
// value type: string | instanceof Error: false
// value type: object | instanceof Error: false
// value type: number | instanceof Error: false
// fake .message reads fine: pretending
// but it has no name: undefined

// ---- ANSWER ----
// instanceof Error is true for Error and all its subclasses and false for
// strings, numbers and plain objects, so use it before trusting .message.
