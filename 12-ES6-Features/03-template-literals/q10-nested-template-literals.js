/* =============================================================
   12-ES6-Features / 03-template-literals / Q10
   ============================================================= */

// ---- QUESTION ----
// Can a template literal appear inside the placeholder of another template
// literal?

// ---- EXPLANATION ----
// Yes. A placeholder holds an expression, and a template literal is an
// expression, so backticks nest as deeply as you like.
// The parser tracks the braces, so the inner backticks never close the outer
// string - this is what makes conditional fragments and map callbacks readable.
// It was designed this way so a branch such as a ternary can build its own
// piece of text in place.
// The trap is depth: two levels stay readable, three become unreadable, so pull
// the inner piece into a named variable or a small function.

// ---- CODE ----
const account = { name: "Ada", isAdmin: true, tags: ["js", "node"] };

const badge = `Account: ${account.isAdmin ? `[admin: ${account.name}]` : `[user: ${account.name}]`}`;
console.log(badge);

const tagLine = `Tags -> ${account.tags.map((tag) => `#${tag}`).join(" ")}`;
console.log(tagLine);

const roleLabel = account.isAdmin ? `[admin: ${account.name}]` : `[user: ${account.name}]`;
console.log(`Flattened version is easier to read: ${roleLabel}`);

// ---- OUTPUT ----
// Account: [admin: Ada]
// Tags -> #js #node
// Flattened version is easier to read: [admin: Ada]

// ---- ANSWER ----
// Nesting is legal because a placeholder takes any expression, but keep it to
// one level and name the inner piece when it grows.
