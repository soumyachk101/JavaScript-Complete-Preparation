/* =============================================================
   08-Strings / 06-regex-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// What does a negated character class like [^0-9] match?

// ---- BEKKHA (Bangla) ----
// Class-er SHURUTE ^ dile mane ulto hoy: "ei gulo chara jekono character".
// [^0-9] tai digit chara shob - letter, space, dash, symbol shob dhorbe.
// Ei jonno replace(/[^0-9]/g, "") diye kono text theke shudhu digit
// tene ana jay.
// Trap: ^ shudhu class-er PROTHOM position-e negation; class-er bhitor
// onno jaygay ^ mane just ekta literal caret character.

// ---- CODE ----
const mixedText = "a1b2c3";
console.log("non-digit chars ->", JSON.stringify(mixedText.match(/[^0-9]/g)));
console.log("digits kept     ->", mixedText.replace(/[^0-9]/g, ""));

const phoneText = "017-1234 5678";
console.log("clean phone     ->", phoneText.replace(/[^0-9]/g, ""));

console.log("caret first = negation ->", /[^abc]/.test("a"));
console.log("caret later = literal  ->", /[a^]/.test("^"));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// [^...] mane oi set-er baire-r character; ^ shudhu prothom position-e negation.
