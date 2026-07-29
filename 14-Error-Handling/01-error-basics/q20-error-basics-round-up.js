/* =============================================================
   14-Error-Handling / 01-error-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// Can you build a reporter that inspects any thrown value and describes it safely?

// ---- EXPLANATION ----
// This pulls the whole subfolder together: a catch receives an arbitrary value,
// so the reporter must first decide whether it is a real Error. Real errors are
// described by name, message and constructor; anything else is normalised into
// an Error so the rest of the program sees one consistent shape. Nothing prints
// a raw stack, only its first line. The trap this avoids is code that assumes
// every caught value already has .message.

// ---- CODE ----
function toRealError(thrownValue) {
  if (thrownValue instanceof Error) {
    return thrownValue;
  }
  return new Error(`non-error thrown: ${String(thrownValue)}`);
}

function describe(thrownValue) {
  const realError = toRealError(thrownValue);
  return {
    name: realError.name,
    builtBy: realError.constructor.name,
    message: realError.message,
    wasAlreadyAnError: thrownValue instanceof Error,
    headline: realError.stack.split("\n")[0],
  };
}

const riskyOperations = [
  () => JSON.parse("{oops}"),
  () => null.length,
  () => { throw "a bare string"; },
  () => { throw new RangeError("index 12 is out of bounds"); },
  () => "no failure here",
];

for (const riskyOperation of riskyOperations) {
  try {
    const value = riskyOperation();
    console.log("ok      ->", value);
  } catch (thrownValue) {
    const report = describe(thrownValue);
    console.log("failure ->", report.name, "| built by", report.builtBy,
      "| already an Error:", report.wasAlreadyAnError);
    console.log("           message:", report.message);
  }
}

// ---- OUTPUT ----
// failure -> SyntaxError | built by SyntaxError | already an Error: true
//            message: Expected property name or '}' in JSON at position 1 (line 1 column 2)
// failure -> TypeError | built by TypeError | already an Error: true
//            message: Cannot read properties of null (reading 'length')
// failure -> Error | built by Error | already an Error: false
//            message: non-error thrown: a bare string
// failure -> RangeError | built by RangeError | already an Error: true
//            message: index 12 is out of bounds
// ok      -> no failure here

// ---- ANSWER ----
// A safe reporter normalises any thrown value into an Error, then reads name,
// constructor and message rather than dumping the object or its stack.
