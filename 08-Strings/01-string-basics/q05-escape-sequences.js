/* =============================================================
   08-Strings / 01-string-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// What do the escape sequences \n, \t, \\, \" and \' actually produce inside a string?

// ---- EXPLANATION ----
// A backslash is a "signal" character inside a string; it gives the next
// character special meaning: \n is newline, \t is tab, \" is a quote, etc.
// If you want an actual literal backslash, you need to write a double
// backslash \\. The trap is that when writing a Windows path, a single
// backslash can accidentally turn into a newline or tab (\n or \t),
// which also shrinks the string's length.

// ---- CODE ----
const newLineDemo = "first\nsecond";
const tabDemo = "name\tage";
const backslashDemo = "C:\\Users\\Soumya";
const quoteDemo = "she said \"ok\" and I said \'fine\'";

console.log("newline demo ->");
console.log(newLineDemo);
console.log("tab demo ->");
console.log(tabDemo);
console.log("backslash demo ->", backslashDemo);
console.log("backslash demo length ->", backslashDemo.length);
console.log("quote demo ->", quoteDemo);

// ---- OUTPUT ----
// newline demo ->
// first
// second
// tab demo ->
// name	age
// backslash demo -> C:\Users\Soumya
// backslash demo length -> 15
// quote demo -> she said "ok" and I said 'fine'

// ---- ANSWER ----
// A backslash makes the next character special; you need \\ for a real backslash.
