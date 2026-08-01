/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you write one handler that reacts differently depending on which
// built-in error type came out of an operation?

// ---- EXPLANATION ----
// A dispatcher maps each error type to a recovery action instead of treating
// every failure the same way.
// A Map keyed by the constructor keeps the table readable, and the lookup uses
// instanceof so that subclasses still match their parent entry.
// The order of the table entries matters: iterate from most specific to most
// general and stop at the first hit, with Error as the final fallback.
// Every branch must return something the caller can use, not just log.

// ---- CODE ----
const recoveryActions = new Map([
  [TypeError, "fix the value type and retry"],
  [RangeError, "clamp the number into range"],
  [SyntaxError, "reject the input as unparsable"],
  [URIError, "keep the raw undecoded string"],
  [ReferenceError, "a name is missing - this is a code bug"],
  [Error, "log it and give up gracefully"],
]);

function runWithRecovery(operationName, riskyOperation) {
  try {
    return `${operationName} -> ok: ${riskyOperation()}`;
  } catch (caught) {
    for (const [errorType, action] of recoveryActions) {
      if (caught instanceof errorType) {
        return `${operationName} -> ${caught.name}: ${action}`;
      }
    }
    return `${operationName} -> unknown thrown value`;
  }
}

console.log(runWithRecovery("parse", () => JSON.parse("{oops}")));
console.log(runWithRecovery("round", () => (1.5).toFixed(200)));
console.log(runWithRecovery("decode", () => decodeURI("%E0%A4%A")));
console.log(runWithRecovery("call", () => undefined()));
console.log(runWithRecovery("custom", () => {
  throw new Error("disk full");
}));
console.log(runWithRecovery("healthy", () => "no problem"));

// ---- OUTPUT ----
// parse -> SyntaxError: reject the input as unparsable
// round -> RangeError: clamp the number into range
// decode -> URIError: keep the raw undecoded string
// call -> TypeError: fix the value type and retry
// custom -> Error: log it and give up gracefully
// healthy -> ok: no problem

// ---- ANSWER ----
// Keep a table from error constructor to recovery action, walk it from specific
// to general with instanceof, and let Error be the final fallback entry.
