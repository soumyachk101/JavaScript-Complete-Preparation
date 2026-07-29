/* =============================================================
   08-Strings / 03-extract-and-slice / Q12
   ============================================================= */

// ---- QUESTION ----
// How does the deprecated substr(start, length) differ from slice, and why
// should you avoid it?

// ---- EXPLANATION ----
// substr's second argument is NOT the end index, it's the LENGTH — that's
// exactly where the confusion happens.
// substr(2, 3) means starting at index 2, take 3 characters.
// It's deprecated (kept alive only for legacy web compatibility), and
// shouldn't be used in new code. You can do the same thing with slice:
// slice(2, 2 + 3).

// ---- CODE ----
const alphabetText = "abcdefgh";

console.log("substr(2, 3) -> from index 2, 3 characters ->", alphabetText.substr(2, 3));
console.log("slice(2, 5)  -> from index 2, up to 5 ->", alphabetText.slice(2, 5));
console.log("substr rule -> slice(start, start + length) ->", alphabetText.slice(2, 2 + 3));

// ---- OUTPUT ----
// substr(2, 3) -> from index 2, 3 characters -> cde
// slice(2, 5)  -> from index 2, up to 5 -> cde
// substr rule -> slice(start, start + length) -> cde

// ---- ANSWER ----
// substr's 2nd argument is a length, and it's deprecated — use slice instead.
