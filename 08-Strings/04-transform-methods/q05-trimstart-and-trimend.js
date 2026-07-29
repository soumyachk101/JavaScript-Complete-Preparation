/* =============================================================
   08-Strings / 04-transform-methods / Q05
   ============================================================= */

// ---- QUESTION ----
// How do trimStart() and trimEnd() differ from trim(), and when would you
// want to clean only one side of a string?

// ---- EXPLANATION ----
// trimStart() removes leading whitespace, trimEnd() removes trailing whitespace,
// and trim() does both at once.
// One-sided trimming matters when indentation is meaningful — for example
// keeping code indentation while dropping trailing spaces from each line.
// Trap: the old aliases trimLeft/trimRight still exist for legacy reasons;
// prefer trimStart/trimEnd because those are the standard names.

// ---- CODE ----
const indentedLine = "    const total = 10;    ";

console.log("raw        ->", JSON.stringify(indentedLine));
console.log("trimStart  ->", JSON.stringify(indentedLine.trimStart()));
console.log("trimEnd    ->", JSON.stringify(indentedLine.trimEnd()));
console.log("trim       ->", JSON.stringify(indentedLine.trim()));

console.log("raw length       ->", indentedLine.length);
console.log("trimEnd length   ->", indentedLine.trimEnd().length);
console.log("indentation kept ->", indentedLine.trimEnd().startsWith("    "));

// ---- OUTPUT ----
// raw        -> "    const total = 10;    "
// trimStart  -> "const total = 10;    "
// trimEnd    -> "    const total = 10;"
// trim       -> "const total = 10;"
// raw length       -> 25
// trimEnd length   -> 21
// indentation kept -> true

// ---- ANSWER ----
// trimStart clears the left side, trimEnd the right side, trim both.
// Use trimEnd() when leading indentation must survive the cleanup.
