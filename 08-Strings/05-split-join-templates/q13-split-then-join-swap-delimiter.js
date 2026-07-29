/* =============================================================
   08-Strings / 05-split-join-templates / Q13
   ============================================================= */

// ---- QUESTION ----
// How can split and join together replace every delimiter in a string?

// ---- EXPLANATION ----
// split cuts on the old delimiter, and join sticks it back together with a
// new delimiter — this replaces every occurrence throughout the string.
// replace() only replaces the first match (without the /g regex flag), so
// this trick is safe and simple. It's useful for slug generation or
// converting file paths.

// ---- CODE ----
const filePath = "users/soumya/notes/day1.txt";
const windowsStyle = filePath.split("/").join("\\");
const dashStyle = filePath.split("/").join("-");
const naiveReplace = filePath.replace("/", "|");

console.log("original path        :", filePath);
console.log("backslash version:", windowsStyle);
console.log("dash version    :", dashStyle);
console.log("replace once   :", naiveReplace);

// ---- OUTPUT ----
// original path        : users/soumya/notes/day1.txt
// backslash version: users\soumya\notes\day1.txt
// dash version    : users-soumya-notes-day1.txt
// replace once   : users|soumya/notes/day1.txt

// ---- ANSWER ----
// split(old).join(new) replaces every delimiter at once; replace() only replaces the first one.
