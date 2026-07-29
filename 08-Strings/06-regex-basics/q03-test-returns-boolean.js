/* =============================================================
   08-Strings / 06-regex-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// What does the test() method return, and when should you prefer it over match()?

// ---- EXPLANATION ----
// regex.test(text) only returns true/false — it doesn't tell you what matched.
// So for a simple "does it exist" check, test() is best, since it's fast
// and needs no null check.
// The trap: some think test() returns the matched string — it doesn't.
// If you need the matched text, use match() or exec() instead.

// ---- CODE ----
const digitPattern = /\d/;

console.log("has digit in 'abc' ->", digitPattern.test("abc"));
console.log("has digit in 'ab3' ->", digitPattern.test("ab3"));
console.log("typeof result      ->", typeof digitPattern.test("ab3"));

const validNamePattern = /^[a-z ]+$/i;
const nameList = ["Soumya", "Rafi 2", "Anik Das"];
for (const candidateName of nameList) {
  console.log("name:", candidateName, "-> valid:", validNamePattern.test(candidateName));
}

// ---- OUTPUT ----
// has digit in 'abc' -> false
// has digit in 'ab3' -> true
// typeof result      -> boolean
// name: Soumya -> valid: true
// name: Rafi 2 -> valid: false
// name: Anik Das -> valid: true

// ---- ANSWER ----
// test() only gives a boolean; if you need the matched text, use match() or exec().
