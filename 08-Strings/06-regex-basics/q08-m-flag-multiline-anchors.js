/* =============================================================
   08-Strings / 06-regex-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// How does the m flag change the meaning of the ^ and $ anchors?

// ---- EXPLANATION ----
// Without m, ^ means the start of the WHOLE string and $ means the end of
// the whole string.
// With the m flag, those anchors also work at the start and end of every LINE.
// So for checking line-by-line rules in multi-line text, you need /m.
// Remember: m only changes ^ and $, not the dot (.) — the dot still doesn't match a newline.

// ---- CODE ----
const multiLineText = "apple\nbanana\ncherry";

console.log("without m, /^\\w+/g ->", JSON.stringify(multiLineText.match(/^\w+/g)));
console.log("with m,    /^\\w+/gm ->", JSON.stringify(multiLineText.match(/^\w+/gm)));
console.log("lines ending with a ->", JSON.stringify(multiLineText.match(/^\w+a$/gm)));
console.log("dot still skips newline ->", /apple.banana/.test(multiLineText));
console.log("m does not help dot     ->", /apple.banana/m.test(multiLineText));

// ---- OUTPUT ----
// without m, /^\w+/g -> ["apple"]
// with m,    /^\w+/gm -> ["apple","banana","cherry"]
// lines ending with a -> ["banana"]
// dot still skips newline -> false
// m does not help dot     -> false

// ---- ANSWER ----
// With m, ^ and $ work per line; it doesn't change how the dot behaves.
