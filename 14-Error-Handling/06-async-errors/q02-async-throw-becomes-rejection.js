/* =============================================================
   14-Error-Handling / 06-async-errors / Q02
   ============================================================= */

// ---- QUESTION ----
// What happens when you throw inside an async function?

// ---- EXPLANATION ----
// An async function always returns a promise, whatever you write inside it.
// A normal return value becomes a resolved promise, and a throw becomes a
// rejected promise carrying the thrown error.
// So the throw never reaches the caller synchronously: the caller sees a
// promise, and only finds the error by awaiting it or attaching .catch.
// The trap is calling it inside a try/catch without await and expecting a catch.

// ---- CODE ----
async function parseConfigValue(rawValue) {
  if (typeof rawValue !== "string") {
    throw new TypeError("config value must be a string");
  }
  return rawValue.trim();
}

async function main() {
  const goodCall = parseConfigValue("  dark  ");
  console.log("a normal call returns a Promise?", goodCall instanceof Promise);
  console.log("awaited value:", JSON.stringify(await goodCall));

  const throwingCall = parseConfigValue(42);
  console.log("a throwing call also returns a Promise?", throwingCall instanceof Promise);

  try {
    await throwingCall;
  } catch (error) {
    console.log("the throw arrived as a rejection:", error.name);
    console.log("message:", error.message);
  }
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// An async function always hands back a promise, so a throw inside it becomes a
// rejection that the caller must await or .catch.
