/* =============================================================
   08-Strings / 01-string-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// What happens when you try to change a single character with someString[0] = "X"?

// ---- EXPLANATION ----
// Strings in JavaScript are immutable, meaning once created, their
// characters cannot be changed.
// So writing someString[0] = "X" doesn't throw an error (in sloppy mode),
// but it also doesn't change anything — it's silently ignored.
// The trap is that it fails silently, making the bug hard to spot. To
// actually change it, you need to build a new string, for example by
// joining pieces with slice.

// ---- CODE ----
let greetingText = "hello";
greetingText[0] = "X";

console.log("after the assignment ->", greetingText);

const changedText = "X" + greetingText.slice(1);
console.log("after building a new string ->", changedText);
console.log("the original is still ->", greetingText);

// ---- OUTPUT ----
// after the assignment -> hello
// after building a new string -> Xello
// the original is still -> hello

// ---- ANSWER ----
// Nothing happens; strings are immutable — to change one, you must build a new string.
