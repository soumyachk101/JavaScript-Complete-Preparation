/* =============================================================
   08-Strings / 04-transform-methods / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you turn plain counter numbers into fixed-width invoice ids like
// INV-00042 using padStart()?

// ---- EXPLANATION ----
// padStart(targetLength, padText) adds padText to the FRONT until the string
// reaches targetLength. It is the standard way to build zero-padded ids.
// padStart is a STRING method, so a number must be converted first with
// String(value) or value.toString() — otherwise you get a TypeError.
// Trap: the first argument is the FINAL total length, not the number of
// padding characters to add.

// ---- CODE ----
function buildInvoiceId(counterValue) {
  return "INV-" + String(counterValue).padStart(5, "0");
}

console.log("counter 42    ->", buildInvoiceId(42));
console.log("counter 7     ->", buildInvoiceId(7));
console.log("counter 12345 ->", buildInvoiceId(12345));

const rawCounter = 42;
console.log("padded piece  ->", String(rawCounter).padStart(5, "0"));
console.log("final length  ->", String(rawCounter).padStart(5, "0").length);

// ---- OUTPUT ----
// counter 42    -> INV-00042
// counter 7     -> INV-00007
// counter 12345 -> INV-12345
// padded piece  -> 00042
// final length  -> 5

// ---- ANSWER ----
// padStart(totalLength, "0") builds fixed-width ids; convert numbers to
// strings first, and remember the argument is the final length.
