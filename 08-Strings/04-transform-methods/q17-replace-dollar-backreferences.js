/* =============================================================
   08-Strings / 04-transform-methods / Q17
   ============================================================= */

// ---- QUESTION ----
// How do $1 and $2 inside the replacement string let you reorder the parts
// of a matched value, such as flipping a date or a name?

// ---- EXPLANATION ----
// Parentheses in the regex create capture groups, and $1, $2, $3 refer to
// them inside the replacement STRING — no callback needed.
// Rewriting is then just a matter of listing the groups in a new order.
// $& means the whole match, which is handy for wrapping text.
// Trap: the numbers are 1-based and count opening parentheses left to right,
// so $0 does not exist and swapping the numbers silently reorders wrongly.

// ---- CODE ----
const isoDate = "2026-07-29";
console.log("iso to day-first ->", isoDate.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1"));

const fullName = "Ada Lovelace";
console.log("last, first      ->", fullName.replace(/(\w+) (\w+)/, "$2, $1"));

const phoneDigits = "9876543210";
console.log("grouped phone    ->", phoneDigits.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3"));

console.log("whole match wrap ->", "urgent".replace(/urgent/, "[$&]"));

// ---- OUTPUT ----
// iso to day-first -> 29/07/2026
// last, first      -> Lovelace, Ada
// grouped phone    -> (987) 654-3210
// whole match wrap -> [urgent]

// ---- ANSWER ----
// Capture groups plus $1/$2 in the replacement string reorder matched parts,
// and $& inserts the entire match.
