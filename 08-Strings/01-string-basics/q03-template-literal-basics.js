/* =============================================================
   08-Strings / 01-string-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// What does a template literal give you that a normal quoted string does not?

// ---- EXPLANATION ----
// A string written with backticks is called a template literal, and inside
// it you can write ${...} to insert a value directly, without needing a
// separate + operator. This is much easier to read, especially when joining
// several variables. The trap is that inside a normal quoted string,
// writing ${name} stays as literal text — the value does not get inserted.

// ---- CODE ----
const userName = "Soumya";
const courseName = "JavaScript";

const oldStyle = "Hi " + userName + ", welcome to " + courseName;
const templateStyle = `Hi ${userName}, welcome to ${courseName}`;
const notATemplate = "Hi ${userName}";

console.log("using plus ->", oldStyle);
console.log("using template literal ->", templateStyle);
console.log("dollar-brace in a normal quote ->", notATemplate);
console.log("are both results the same? ->", oldStyle === templateStyle);

// ---- OUTPUT ----
// using plus -> Hi Soumya, welcome to JavaScript
// using template literal -> Hi Soumya, welcome to JavaScript
// dollar-brace in a normal quote -> Hi ${userName}
// are both results the same? -> true

// ---- ANSWER ----
// Inside backticks, ${} lets you insert a value directly; a normal quote can't do that.
