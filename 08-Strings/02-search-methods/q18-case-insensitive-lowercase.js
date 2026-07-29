/* =============================================================
   08-Strings / 02-search-methods / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you perform a case-insensitive search by normalizing both strings?

// ---- BEKKHA (Bangla) ----
// Duito string-ke toLowerCase() kore ek same case-e ana hoy, tarpor compare.
// Eta regex chhara-i kaj kore, tai includes/indexOf-er sathe bhalo mile.
// Trap: ek dik lowercase korle hobe na -- search term ar text duitai korte hobe.
// Original string change hoy na, karon string immutable -- notun copy ashe.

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

// ---- UTTOR (short answer) ----
// Dui dik-i toLowerCase() kore compare korle case-insensitive search hoy.
