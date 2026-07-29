/* =============================================================
   08-Strings / 06-regex-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// Why does /cat/ match inside "concatenate" while /\bcat\b/ does not?

// ---- EXPLANATION ----
// \b is a zero-width boundary: it marks the spot where a word character
// [A-Za-z0-9_] sits next to a non-word character or the start/end of the text.
// It consumes nothing, it only asserts a position, so it never appears in the
// matched text.
// Wrapping a word in \b...\b turns a substring search into a whole-word search.
// Trap: \B is the opposite (a NON-boundary), and \b treats digits and the
// underscore as word characters, so \bcat\b still fails inside "cat_food".

// ---- CODE ----
const sentenceText = "The cat sat, but concatenate and category are different.";

console.log("plain /cat/ hits    ->", JSON.stringify(sentenceText.match(/cat/g)));
console.log("whole word /\\bcat\\b/ ->", JSON.stringify(sentenceText.match(/\bcat\b/g)));
console.log("inside word only    ->", JSON.stringify(sentenceText.match(/\Bcat/g)));

console.log("test concatenate plain ->", /cat/.test("concatenate"));
console.log("test concatenate bound ->", /\bcat\b/.test("concatenate"));
console.log("test cat_food bound    ->", /\bcat\b/.test("cat_food"));
console.log("test punctuation       ->", /\bcat\b/.test("the cat, please"));

console.log("boundary is zero width ->", "the cat here".match(/\bcat\b/)[0].length);
console.log("replace whole word ->", sentenceText.replace(/\bcat\b/g, "dog"));

// ---- OUTPUT ----
// plain /cat/ hits    -> ["cat","cat","cat"]
// whole word /\bcat\b/ -> ["cat"]
// inside word only    -> ["cat"]
// test concatenate plain -> true
// test concatenate bound -> false
// test cat_food bound    -> false
// test punctuation       -> true
// boundary is zero width -> 3
// replace whole word -> The dog sat, but concatenate and category are different.

// ---- ANSWER ----
// \b asserts a word edge without consuming characters, turning a substring search into a whole-word one.
