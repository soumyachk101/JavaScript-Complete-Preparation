/* =============================================================
   04-Conditionals / 06-logical-operators / Q18
   ============================================================= */

// ---- QUESTION ----
// Take a hard to read negated condition like `!(isDraft || isArchived ||
// isBanned)` and rewrite it so a human can read it at a glance.

// ---- BEKKHA (Bangla) ----
// Boro NOT-er bhitore onek || thakle mathay dhorte kosto hoy.
// De Morgan diye NOT bhitore dhukao: !(A || B || C) -> !A && !B && !C.
// Tarpor prottek tukro-ke naam dao, ba puro jinish-ke ekta positive naam dao.
// Lokkho: code-ta jeno inglish bakko-r moto pora jay.

// ---- CODE ----
const isDraft = false;
const isArchived = false;
const isBanned = false;

const hardToRead = !(isDraft || isArchived || isBanned);
console.log("original  !(isDraft || isArchived || isBanned) =", hardToRead);

const deMorganVersion = !isDraft && !isArchived && !isBanned;
console.log("de morgan !isDraft && !isArchived && !isBanned =", deMorganVersion);

const isVisibleToPublic = !isDraft && !isArchived && !isBanned;
console.log("named     isVisibleToPublic                    =", isVisibleToPublic);
console.log("tinta version-i same ->", hardToRead === deMorganVersion && deMorganVersion === isVisibleToPublic);

if (isVisibleToPublic) {
  console.log("Post publicly dekhano jabe");
} else {
  console.log("Post lukono thakbe");
}

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// De Morgan diye NOT-ke bhitore niye jao, tarpor result-ke ekta positive naam
// dao (jemon isVisibleToPublic). Mane ek-i, porte onek shohoj.
