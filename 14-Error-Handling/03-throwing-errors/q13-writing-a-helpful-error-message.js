/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q13
   ============================================================= */

// ---- QUESTION ----
// What makes an error message actually useful to whoever reads it later,
// versus a message that just says "error" or "invalid input"?

// ---- EXPLANATION ----
// A helpful message answers three questions: WHAT went wrong, WHERE it
// happened (which function/field), and HOW to fix it (or what value was
// expected).
// "invalid input" tells a future reader nothing they did not already know from
// the fact that something crashed. "loadConfig: 'port' must be a number
// between 1 and 65535, got 'abc'" tells them exactly what to change.
// The trap: it costs nothing extra to include the function name and the bad
// value in the message, and it saves real debugging time later.

// ---- CODE ----
function setServerPort(portValue) {
  const isValidPort =
    typeof portValue === "number" && portValue >= 1 && portValue <= 65535;

  if (!isValidPort) {
    throw new Error(
      `setServerPort: 'port' must be a number between 1 and 65535, got ${JSON.stringify(portValue)}`
    );
  }
  return portValue;
}

function vagueSetServerPort(portValue) {
  const isValidPort =
    typeof portValue === "number" && portValue >= 1 && portValue <= 65535;

  if (!isValidPort) {
    throw new Error("invalid input");
  }
  return portValue;
}

try {
  setServerPort("abc");
} catch (error) {
  console.log("helpful message:", error.message);
}

try {
  vagueSetServerPort("abc");
} catch (error) {
  console.log("vague message  :", error.message);
}

console.log("valid port accepted:", setServerPort(8080));

// ---- OUTPUT ----
// helpful message: setServerPort: 'port' must be a number between 1 and 65535, got "abc"
// vague message  : invalid input
// valid port accepted: 8080

// ---- ANSWER ----
// Include what failed, which function/field it happened in, and what value was
// expected (or received) - that turns a crash log into a fix instruction.
