/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you sort a name list in real alphabetical order regardless of case?

// ---- BEKKHA (Bangla) ----
// sort()-er bhitor comparator hisebe localeCompare use korte hobe.
// Comparator negative/0/positive return korle sort sei order mene sajay,
// ar localeCompare thik oi rokom number-i dey - tai perfect match.
// sensitivity: "base" dile uppercase-lowercase mix thakleo alphabet order thik thake.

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

// ---- UTTOR (short answer) ----
// sort((a1, b1) => a1.localeCompare(b1)) diye alphabet order pao.
// Case ignore korte sensitivity: "base" option add koro.
