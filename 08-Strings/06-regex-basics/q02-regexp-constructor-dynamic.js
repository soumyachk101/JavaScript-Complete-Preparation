/* =============================================================
   08-Strings / 06-regex-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// When should you use the RegExp constructor, and why do backslashes need to be doubled?

// ---- BEKKHA (Bangla) ----
// Pattern jodi runtime-e toiri hoy (user input, variable) tokhon literal
// diye hobe na, new RegExp(patternString, flags) lagbe.
// Trap: string-er bhitor "\d" likhle JS oi backslash ta kheye fele, tai
// pattern hoye jay just "d". Sothik ta holo "\\d" - ek ta backslash bache.
// Mone rakhbe: literal-e ek backslash, constructor string-e dui backslash.

// ---- CODE ----
const wordFromUser = "cat";
const dynamicPattern = new RegExp(wordFromUser, "i");
console.log("dynamic source ->", dynamicPattern.source);
console.log("dynamic test   ->", dynamicPattern.test("A CAT here"));

const wrongDigitPattern = new RegExp("\d");
const rightDigitPattern = new RegExp("\\d");
console.log("single backslash source ->", wrongDigitPattern.source);
console.log("double backslash source ->", rightDigitPattern.source);
console.log("wrong on 'ab5' ->", wrongDigitPattern.test("ab5"));
console.log("wrong on 'code' ->", wrongDigitPattern.test("code"));
console.log("right on 'ab5' ->", rightDigitPattern.test("ab5"));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// Dynamic pattern-e new RegExp lagbe; string-er moddhe "\\d" likhte hoy.
