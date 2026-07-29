/* =============================================================
   08-Strings / 06-regex-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// What does the test() method return, and when should you prefer it over match()?

// ---- BEKKHA (Bangla) ----
// regex.test(text) shudhu true/false dey - ki match holo ta dey na.
// Tai "ache ki nai" check korte test() best, karon eta fast ar
// null check korte hoy na.
// Trap: keu bhabe test() match string return kore - kore na. Match text
// lagle match() ba exec() use korte hobe.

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
// placeholder

// ---- UTTOR (short answer) ----
// test() shudhu boolean dey; match text lagle match() ba exec() lagbe.
