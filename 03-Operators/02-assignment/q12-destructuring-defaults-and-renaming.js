/* =============================================================
   03-Operators / 02-assignment / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you rename a destructured key and give it a default value?

// ---- EXPLANATION ----
// The syntax is { originalKey: newName = defaultValue }. The colon renames, the
// equals sign supplies the fallback.
// The default fires ONLY for undefined. A null, 0 or "" in the source is kept,
// which surprises people expecting || behaviour.
// Defaults are evaluated lazily, so a function call in the default position runs
// only when the key is actually missing.
// A default on the whole parameter ( = {} ) lets a function be called with no
// argument at all.

// ---- CODE ----
function expensiveDefaultPort() {
  console.log("  -> expensiveDefaultPort() ran");
  return 8080;
}

function connect({ host: hostName = "localhost", port: portNumber = expensiveDefaultPort() } = {}) {
  console.log("connecting to", hostName + ":" + portNumber);
}

connect({ host: "api.example.com", port: 443 });
connect({ host: "api.example.com" });
connect();

// Defaults only fire for undefined.
const rawSettings = { timeout: null, retries: 0, label: "" };
const {
  timeout: timeoutValue = 5000,
  retries: retryValue = 3,
  label: labelValue = "untitled",
  missingKey: missingValue = "filled in",
} = rawSettings;

console.log("timeout (null kept):", timeoutValue);
console.log("retries (0 kept)   :", retryValue);
console.log("label (empty kept) :", JSON.stringify(labelValue));
console.log("missing key        :", missingValue);

// Renaming avoids a collision with an existing variable.
const responseBody = { data: [1, 2, 3] };
const data = "already used";
const { data: responseData } = responseBody;
console.log("outer data:", data, "| renamed:", responseData);

// ---- OUTPUT ----
// connecting to api.example.com:443
//   -> expensiveDefaultPort() ran
// connecting to api.example.com:8080
//   -> expensiveDefaultPort() ran
// connecting to localhost:8080
// timeout (null kept): null
// retries (0 kept)   : 0
// label (empty kept) : ""
// missing key        : filled in
// outer data: already used | renamed: [ 1, 2, 3 ]

// ---- ANSWER ----
// Write { key: newName = fallback }; the fallback applies only to undefined and
// is evaluated lazily.
