/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q05
   ============================================================= */

// ---- QUESTION ----
// Your catch block may receive a value that someone else threw, and it might
// not be an Error at all - how do you defend against that?

// ---- EXPLANATION ----
// A catch parameter is whatever was thrown: an Error, a string, an object,
// even undefined. Reading .message on those gives undefined.
// The defensive fix is one small helper that returns the value unchanged when
// it is already an Error, and wraps anything else in a new Error that keeps a
// readable description of what was actually thrown.
// After normalising, the rest of your handler can assume .name and .message.

// ---- CODE ----
function normaliseThrownValue(thrownValue) {
  if (thrownValue instanceof Error) {
    return thrownValue;
  }
  const description =
    typeof thrownValue === "object" && thrownValue !== null
      ? JSON.stringify(thrownValue)
      : String(thrownValue);
  return new Error("non-Error value was thrown: " + description);
}

const failingOperations = [
  {
    label: "a real Error",
    run() {
      throw new Error("the disk is full");
    },
  },
  {
    label: "a string    ",
    run() {
      throw "the disk is full";
    },
  },
  {
    label: "an object   ",
    run() {
      throw { code: "EDISKFULL", device: "sda1" };
    },
  },
  {
    label: "undefined   ",
    run() {
      throw undefined;
    },
  },
];

for (const operation of failingOperations) {
  try {
    operation.run();
  } catch (thrownValue) {
    const normalisedError = normaliseThrownValue(thrownValue);
    console.log(
      operation.label,
      "->",
      normalisedError.name + ": " + normalisedError.message
    );
  }
}

// ---- OUTPUT ----
// FILL

// ---- ANSWER ----
// Never trust the catch parameter to be an Error; run it through a small
// normaliser first so the rest of the handler always has name and message.
