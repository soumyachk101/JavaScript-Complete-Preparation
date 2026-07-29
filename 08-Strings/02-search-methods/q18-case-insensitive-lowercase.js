/* =============================================================
   08-Strings / 02-search-methods / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you perform a case-insensitive search by normalizing both strings?

// ---- EXPLANATION ----
// Convert both strings with toLowerCase() so they're in the same casing, then compare.
// This works without regex, so it pairs nicely with includes()/indexOf().
// The trap: lowercasing only one side isn't enough — both the search term
// and the text need it.
// The original string doesn't change, because strings are immutable — you get a new copy.

// ---- CODE ----
const productTitle = "Gaming LAPTOP Pro";
const userSearchInput = "laptop";

console.log("title ->", productTitle);
console.log("search ->", userSearchInput);
console.log("raw includes ->", productTitle.includes(userSearchInput));

const normalizedTitle = productTitle.toLowerCase();
const normalizedSearch = userSearchInput.toLowerCase();
console.log("normalized includes ->", normalizedTitle.includes(normalizedSearch));
console.log("normalized index ->", normalizedTitle.indexOf(normalizedSearch));
console.log("original untouched ->", productTitle);

// ---- OUTPUT ----
// title -> Gaming LAPTOP Pro
// search -> laptop
// raw includes -> false
// normalized includes -> true
// normalized index -> 7
// original untouched -> Gaming LAPTOP Pro

// ---- ANSWER ----
// Apply toLowerCase() to both sides before comparing to get a case-insensitive search.
