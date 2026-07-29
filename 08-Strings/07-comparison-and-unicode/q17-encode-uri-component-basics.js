/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q17
   ============================================================= */

// ---- QUESTION ----
// What does encodeURIComponent do to spaces, symbols, and non-ASCII characters?

// ---- BEKKHA (Bangla) ----
// encodeURIComponent unsafe character-ke percent-escape (%XX) kore dey,
// jate URL-er ekta piece hisebe seta nirapade boshano jay.
// Space -> %20, & -> %26, = -> %3D, / -> %2F.
// Non-ASCII character age UTF-8 byte-e convert hoy, tarpor prottek byte %XX hoy -
// tai ekta accented letter dui-ta escape group hoye ashe.

// ---- CODE ----
const searchText = "hello world & more";
console.log("original ->", searchText);
console.log("encoded  ->", encodeURIComponent(searchText));

console.log("slash ->", encodeURIComponent("a/b"));
console.log("equals ->", encodeURIComponent("key=value"));
console.log("question ->", encodeURIComponent("what?"));

const accentedText = "caf\u00E9";
console.log("accented ->", accentedText, "-> encoded ->", encodeURIComponent(accentedText));

console.log("safe chars stay ->", encodeURIComponent("A-Z_a-z.0~9"));

// ---- OUTPUT ----
// original -> hello world & more
// encoded  -> hello%20world%20%26%20more
// slash -> a%2Fb
// equals -> key%3Dvalue
// question -> what%3F
// accented -> café -> encoded -> caf%C3%A9
// safe chars stay -> A-Z_a-z.0~9

// ---- UTTOR (short answer) ----
// Unsafe character %XX hoye jay, space -> %20.
// Non-ASCII age UTF-8 byte hoy, tarpor prottek byte escape hoy.
