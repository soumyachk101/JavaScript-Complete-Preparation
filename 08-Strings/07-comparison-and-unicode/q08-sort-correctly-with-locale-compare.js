/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you sort a name list in real alphabetical order regardless of case?

// ---- EXPLANATION ----
// Use localeCompare as the comparator inside sort().
// sort() arranges items based on a negative/0/positive return, and
// localeCompare returns exactly that kind of number — a perfect match.
// Passing sensitivity: "base" keeps alphabetical order correct even with
// mixed upper/lowercase.

// ---- CODE ----
const studentNames = ["amit", "Zara", "Bikash", "chandan", "Ankit"];

const localeSorted = [...studentNames].sort((leftName, rightName) => leftName.localeCompare(rightName));
console.log("localeCompare sort ->", localeSorted.join(", "));

const caseInsensitiveSorted = [...studentNames].sort((leftName, rightName) =>
  leftName.localeCompare(rightName, "en", { sensitivity: "base" })
);
console.log("case-insensitive sort ->", caseInsensitiveSorted.join(", "));

console.log("plain sort for contrast ->", [...studentNames].sort().join(", "));

// ---- OUTPUT ----
// localeCompare sort -> amit, Ankit, Bikash, chandan, Zara
// case-insensitive sort -> amit, Ankit, Bikash, chandan, Zara
// plain sort for contrast -> Ankit, Bikash, Zara, amit, chandan

// ---- ANSWER ----
// Use sort((a1, b1) => a1.localeCompare(b1)) to get alphabetical order.
// Add sensitivity: "base" to ignore case.
