/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q04
   ============================================================= */

// ---- QUESTION ----
// Why must an arrow function wrap an object literal in parentheses when it
// returns one concisely?

// ---- EXPLANATION ----
// After => JavaScript sees an opening brace as the start of a function body, not
// as the start of an object literal.
// So (id) => { id: id } is parsed as a block containing a label named id and a
// useless expression - the function returns undefined.
// Wrapping the object in parentheses, (id) => ({ id: id }), forces the parser to
// read it as an expression, so it is returned.
// The trap is silent: nothing throws, you simply get undefined everywhere the
// object was expected.

// ---- CODE ----
const makeUserBroken = (userName) => { name: userName };
const makeUserFixed = (userName) => ({ name: userName, role: "reader" });
const makeUserExplicit = (userName) => {
  return { name: userName, role: "reader" };
};

console.log("broken result  :", String(makeUserBroken("ada")));
console.log("with parens    :", JSON.stringify(makeUserFixed("ada")));
console.log("explicit return:", JSON.stringify(makeUserExplicit("ada")));

// ---- OUTPUT ----
// broken result  : undefined
// with parens    : {"name":"ada","role":"reader"}
// explicit return: {"name":"ada","role":"reader"}

// ---- ANSWER ----
// Braces after => mean a function body, so wrap the object in parentheses:
// (id) => ({ id: id }).
