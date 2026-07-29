/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q06
   ============================================================= */

// ---- QUESTION ----
// What happens when you destructure into a nested object that does not exist?

// ---- EXPLANATION ----
// The engine first reads the container, then tries to read keys off it. If the
// container is undefined the whole statement throws a TypeError.
// The fix is a default on the container itself: "logging: { level } = {}", which
// supplies an empty object to dig into.
// Common trap: a default on the inner key does not protect you - only a default
// on every level of the path does.

// ---- CODE ----
const configInput = { server: { port: 8080 } };

// Safe: every level has a fallback object.
const {
  server: { port = 80, host = "localhost" } = {},
  database: { name: databaseName = "app_db" } = {},
} = configInput;

console.log("port:", port);
console.log("host:", host);
console.log("databaseName:", databaseName);

// Unsafe: no default on the missing container.
try {
  const { logging: { level } } = configInput;
  console.log("never reached:", level);
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// port: 8080
// host: localhost
// databaseName: app_db
// caught: Cannot read properties of undefined (reading 'level')

// ---- ANSWER ----
// It throws a TypeError; guard each missing level with "= {}" so there is
// always an object to destructure from.
