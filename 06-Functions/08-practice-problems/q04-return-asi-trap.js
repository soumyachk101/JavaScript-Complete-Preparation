/* =============================================================
   06-Functions / 08-practice-problems / Q04
   ============================================================= */

// ---- QUESTION ----
// One function writes the returned object on the line below the `return`
// keyword and the other keeps it on the same line. What does each print, and why?

// ---- EXPLANATION ----
// JavaScript's ASI (Automatic Semicolon Insertion) sees a line break right
// after `return` and inserts a semicolon there -> it becomes `return;`.
// Then JS treats the `{ name: userName }` below as a block statement, where
// `name:` is a label -- no error, but the function returns undefined.
// Common bug: moving `{` to the next line when trying to return a multi-line object.
// Rule: always keep `{` on the same line as `return`.

// ---- CODE ----
function makeUserBroken(userName) {
  return
  {
    name: userName
  };
}

function makeUserFixed(userName) {
  return {
    name: userName
  };
}

console.log("broken ->", makeUserBroken("Soumya"));
console.log("fixed ->", makeUserFixed("Soumya"));
console.log("broken is undefined ->", makeUserBroken("Rahim") === undefined);

// ---- OUTPUT ----
// broken -> undefined
// fixed -> { name: 'Soumya' }
// broken is undefined -> true

// ---- ANSWER ----
// A newline right after `return` triggers ASI to insert a semicolon, making the function return undefined.
// Always keep the opening brace on the same line as return.
