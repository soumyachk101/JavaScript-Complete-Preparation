/* =============================================================
   06-Functions / 03-arrow-functions / Q04
   ============================================================= */

// ---- QUESTION ----
// Why must an arrow function with zero parameters be written with empty parentheses?

// ---- BEKKHA (Bangla) ----
// Zero param er khetre `() => body` likhtei hobe, empty parens skip kora jay na.
// Karon parser ke bujhte hobe ekhane parameter list shesh, tarpor `=>` ashche.
// `=> body` eka likhle JavaScript SyntaxError dey, file e run e kortei parbe na.
// Common bug: student bhabe "param nai tai kichu likhi na" -- kintu `()` ta
// mandatory placeholder hishebe kaj kore.

// ---- CODE ----
const getAppName = () => "Course Tracker";
const getRandomFixed = () => 7;

console.log("app name:", getAppName());
console.log("fixed number:", getRandomFixed());

// eval use kora holo shudhu SyntaxError ta safe bhabe dekhanor jonno
try {
  eval("const brokenArrow = => 5;");
} catch (err) {
  console.log("missing parens error type:", err.name);
}

// ---- OUTPUT ----
// app name: Course Tracker
// fixed number: 7
// missing parens error type: SyntaxError

// ---- UTTOR (short answer) ----
// Param na thakleo `()` likhtei hobe: `() => value`.
// Na likhle parser bujhte pare na ar SyntaxError dey.
