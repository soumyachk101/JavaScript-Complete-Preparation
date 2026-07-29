/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q21
   ============================================================= */

// ---- QUESTION ----
// What is the standard try/finally pattern for releasing a resource?

// ---- EXPLANATION ----
// Acquire the resource before the try statement, use it inside try, and
// release it in finally. Never acquire it inside the try block.
// If acquisition itself fails there is nothing to release, and if the work
// fails, finally still closes the handle before the error travels on.
// The trap: closing at the end of the try block only, which leaks the
// resource on every failure path.

// ---- CODE ----
function openConnection(connectionName) {
  console.log("  opened connection:", connectionName);
  return {
    connectionName,
    isOpen: true,
    query(statement) {
      if (statement.startsWith("DROP")) {
        throw new Error("forbidden statement: " + statement);
      }
      return "rows for " + statement;
    },
    close() {
      this.isOpen = false;
      console.log("  closed connection:", this.connectionName);
    },
  };
}

function runQuery(statement) {
  const connection = openConnection("primary");
  try {
    return connection.query(statement);
  } finally {
    connection.close();
  }
}

console.log("successful query:");
console.log("  result:", runQuery("SELECT id FROM users"));

console.log("failing query:");
try {
  runQuery("DROP TABLE users");
} catch (error) {
  console.log("  caller saw:", error.message);
  console.log("  the connection was already closed by finally");
}

// ---- OUTPUT ----
// successful query:
//   opened connection: primary
//   closed connection: primary
//   result: rows for SELECT id FROM users
// failing query:
//   opened connection: primary
//   closed connection: primary
//   caller saw: forbidden statement: DROP TABLE users
//   the connection was already closed by finally

// ---- ANSWER ----
// Open before try, use inside try, close in finally - that way the resource
// is released on both the success and the failure path.
