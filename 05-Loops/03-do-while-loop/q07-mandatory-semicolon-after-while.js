/* =============================================================
   05-Loops / 03-do-while-loop / Q07
   ============================================================= */

// ---- QUESTION ----
// Why is a semicolon written after the closing while(...) of a do-while loop?

// ---- EXPLANATION ----
// The language grammar treats do-while as a single statement that ends with a
// semicolon, exactly like an assignment statement does.
// Modern engines have a special automatic semicolon insertion rule for
// do-while, so leaving it out usually still parses — but the semicolon is part
// of the official syntax and linters and style guides expect it.
// Note the opposite trap on a normal while loop: a semicolon straight after
// while(condition) becomes an empty body, which is almost always a bug.

// ---- CODE ----
let downloadCount = 0;
do {
  downloadCount++;
} while (downloadCount < 3);
console.log("correct do-while ended with count:", downloadCount);

try {
  const parsedWithoutSemicolon = eval(
    "let retryCount = 0; do { retryCount++; } while (retryCount < 2) retryCount;"
  );
  console.log("omitted semicolon still parsed, value:", parsedWithoutSemicolon);
} catch (parseProblem) {
  console.log("omitted semicolon failed:", parseProblem.name);
}

let emptyBodyCount = 5;
while (emptyBodyCount < 3); // empty body created by this semicolon - a real bug
console.log("stray semicolon on while left count at:", emptyBodyCount);

// ---- OUTPUT ----
// correct do-while ended with count: 3
// omitted semicolon still parsed, value: 2
// stray semicolon on while left count at: 5

// ---- ANSWER ----
// The semicolon officially terminates the do-while statement, so always write
// it — but never put one right after a plain while(condition) header.
