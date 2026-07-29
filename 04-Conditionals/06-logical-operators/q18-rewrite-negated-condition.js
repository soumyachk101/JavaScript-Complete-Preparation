/* =============================================================
   04-Conditionals / 06-logical-operators / Q18
   ============================================================= */

// ---- QUESTION ----
// Take a hard to read negated condition like `!(isDraft || isArchived ||
// isBanned)` and rewrite it so a human can read it at a glance.

// ---- EXPLANATION ----
// A big NOT wrapped around several ||s is hard to keep in your head.
// Use De Morgan to push the NOT inside: `!(A || B || C) -> !A && !B && !C`.
// Then give each piece a name, or give the whole thing one positive name.
// Goal: the code should read like an English sentence.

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
console.log("are all three versions the same ->", hardToRead === deMorganVersion && deMorganVersion === isVisibleToPublic);

if (isVisibleToPublic) {
  console.log("The post can be shown publicly");
} else {
  console.log("The post will stay hidden");
}

// ---- OUTPUT ----
// original  !(isDraft || isArchived || isBanned) = true
// de morgan !isDraft && !isArchived && !isBanned = true
// named     isVisibleToPublic                    = true
// are all three versions the same -> true
// The post can be shown publicly

// ---- ANSWER ----
// Use De Morgan to push the NOT inside, then give the result a positive name
// (like isVisibleToPublic). The meaning is the same, but it's much easier to read.
