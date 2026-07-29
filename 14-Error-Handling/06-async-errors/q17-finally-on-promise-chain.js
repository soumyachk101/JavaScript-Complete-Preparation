/* =============================================================
   14-Error-Handling / 06-async-errors / Q17
   ============================================================= */

// ---- QUESTION ----
// What is .finally on a promise chain for, and can it change the result?

// ---- EXPLANATION ----
// .finally(handler) runs its handler whichever way the chain settled, so it is
// the natural place for cleanup such as closing a connection.
// The handler receives no argument, because it is not supposed to care whether
// the chain succeeded or failed.
// Its return value is ignored: the original value or rejection passes straight
// through. Only throwing inside .finally can replace the outcome.

// ---- CODE ----
function runQuery(shouldFail) {
  return Promise.resolve()
    .then(() => {
      console.log("connection opened");
      if (shouldFail) {
        throw new Error("query timed out");
      }
      return "3 rows";
    })
    .then((rows) => {
      console.log("query returned:", rows);
      return rows;
    })
    .finally(() => console.log("finally: connection closed"))
    .catch((error) => {
      console.log("catch handled:", error.message);
      return "0 rows";
    });
}

async function main() {
  console.log("run 1 result:", await runQuery(false));
  console.log("---");
  console.log("run 2 result:", await runQuery(true));
  console.log("---");

  const passedThrough = await Promise.resolve("original value").finally(
    () => "this return value is ignored"
  );
  console.log("finally cannot change the value:", passedThrough);
}

main();

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// .finally always runs for cleanup, gets no argument, and passes the original
// value or rejection through unchanged.
