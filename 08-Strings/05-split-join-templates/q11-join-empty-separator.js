/* =============================================================
   08-Strings / 05-split-join-templates / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you rebuild the original string from a character array using join("")?

// ---- EXPLANATION ----
// join("") puts nothing in between, so the character array becomes a
// string again.
// split("") and join("") together form a perfect round trip — this is the
// classic recipe for reversing text: split -> reverse -> join.
// Trap: leaving join() with no argument gives a default comma, so don't
// forget to write "".

// ---- CODE ----
const originalWord = "stream";
const letterList = originalWord.split("");
const rebuiltWord = letterList.join("");
const reversedWord = originalWord.split("").reverse().join("");

console.log("letter array    :", JSON.stringify(letterList));
console.log("rebuilt    :", rebuiltWord);
console.log("matches the original?:", rebuiltWord === originalWord);
console.log("reversed        :", reversedWord);

// ---- OUTPUT ----
// letter array    : ["s","t","r","e","a","m"]
// rebuilt    : stream
// matches the original?: true
// reversed        : maerts

// ---- ANSWER ----
// join("") joins with no separator, so split("") + join("") restores the original string.
