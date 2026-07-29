/* =============================================================
   08-Strings / 08-practice-problems / Q22
   ============================================================= */

// ---- QUESTION ----
// Write a function that turns a full name into uppercase initials, for example
// "ada lovelace" into "A.L.".

// ---- EXPLANATION ----
// Trim the input, split it into name parts, take the first character of each
// part, uppercase it, and join the letters with dots.
// Splitting on the /\s+/ regex instead of a single " " collapses double spaces,
// tabs and newlines into one separator.
// Trap 1: "a b".split(" ") on a string with extra spaces produces empty strings
// that would become empty initials, so filter them out (or trim first).
// Trap 2: a single-word name still has to work and simply returns one initial.

// ---- CODE ----
function initialsFromName(fullName) {
  const nameParts = fullName.trim().split(/\s+/).filter((part) => part.length > 0);

  if (nameParts.length === 0) {
    return "";
  }
  const initialLetters = nameParts.map((part) => part[0].toUpperCase());
  return initialLetters.join(".") + ".";
}

console.log("Test 1:", initialsFromName("ada lovelace"));
console.log("Test 2:", initialsFromName("   grace   brewster   murray hopper  "));
console.log("Test 3:", initialsFromName("plato"));

// ---- OUTPUT ----
// Test 1: A.L.
// Test 2: G.B.M.H.
// Test 3: P.

// ---- ANSWER ----
// Trim, split on /\s+/ so runs of whitespace collapse, take part[0] uppercased,
// and join with dots; one-word names return a single initial.
