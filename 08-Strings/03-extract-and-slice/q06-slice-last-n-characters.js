/* =============================================================
   08-Strings / 03-extract-and-slice / Q06
   ============================================================= */

// ---- QUESTION ----
// How can you safely take the last N characters of a string even if the
// string is shorter than N?

// ---- EXPLANATION ----
// slice(-n) doesn't crash even on a short string — it just returns
// whatever is there.
// But writing slice(length - n) could make length - n negative, and then
// it starts counting from the end again, landing in the wrong place.
// So for the last N characters, slice(-n) is the safe choice.

// ---- CODE ----
const longCardNumber = "4539123412341234";
const shortText = "abc";

console.log("long slice(-4) ->", longCardNumber.slice(-4));
console.log("short slice(-4) ->", shortText.slice(-4), "(did not crash)");
console.log("short length ->", shortText.length);

// ---- OUTPUT ----
// long slice(-4) -> 1234
// short slice(-4) -> abc (did not crash)
// short length -> 3

// ---- ANSWER ----
// Use slice(-n) for the last N characters; it's safe even on short strings.
