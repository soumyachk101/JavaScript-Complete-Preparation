/* =============================================================
   12-ES6-Features / 04-destructuring / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you rename a property and give it a default value at the same time?

// ---- EXPLANATION ----
// Combine both forms as key: newName = fallback - the lookup key comes first,
// the new binding name after the colon, and the default after the equals sign.
// Read it as "take key, call it newName, and if that is undefined use fallback".
// This is the everyday shape for consuming an API whose key names are terse and
// whose fields are optional.
// The trap is writing newName: key = fallback by accident, which looks up the
// wrong property and silently defaults every time.

// ---- CODE ----
const serverConfig = { prt: 8080, hst: undefined };

// old way
const oldPort = serverConfig.prt === undefined ? 3000 : serverConfig.prt;
const oldHost = serverConfig.hst === undefined ? "localhost" : serverConfig.hst;
console.log("old way:", oldPort, oldHost);

// new way - rename plus default
const { prt: portNumber = 3000, hst: hostName = "localhost" } = serverConfig;
console.log("new way:", portNumber, hostName);

// a key that is missing entirely behaves the same way
const { tmo: timeoutMs = 5000 } = serverConfig;
console.log("missing key default:", timeoutMs);

// the wrong order looks up a key that does not exist
const { portNumberTypo: prt = 9999 } = serverConfig;
console.log("swapped colon defaults wrongly:", prt);

// ---- OUTPUT ----
// old way: 8080 localhost
// new way: 8080 localhost
// missing key default: 5000
// swapped colon defaults wrongly: 9999

// ---- ANSWER ----
// Use { key: newName = fallback }; the key is always left of the colon, so
// reversing the two sides reads a nonexistent property and always defaults.
