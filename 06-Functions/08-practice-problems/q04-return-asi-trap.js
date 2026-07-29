/* =============================================================
   06-Functions / 08-practice-problems / Q04
   ============================================================= */

// ---- QUESTION ----
// One function writes the returned object on the line below the `return`
// keyword and the other keeps it on the same line. What does each print, and why?

// ---- BEKKHA (Bangla) ----
// JavaScript er ASI (Automatic Semicolon Insertion) `return` er por line break
// dekhlei sekhane semicolon boshiye dey -> `return;` hoye jay.
// Tar por nicher `{ name: userName }` ke JS ekta block statement mone kore,
// jekhane `name:` ekta label -> kono error nei, kintu function undefined return kore.
// Common bug: multi-line object return korte giye `{` ke porer line e neya.
// Niyom: `return` er sathei `{` ekei line e rakho.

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

// ---- UTTOR (short answer) ----
// `return` er porei newline dile ASI semicolon boshay, function undefined dey.
// Opening brace sob somoy return er sathe ek line e rakho.
