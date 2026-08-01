/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you drive the same validation from a rules table so adding a field
// means adding one row rather than editing the function body?

// ---- EXPLANATION ----
// Each rule is a small object: which field it guards, a check function that
// returns true when the value is acceptable, and the message to report.
// The validator then becomes a loop over the table, which keeps the logic in
// one place and makes the rules readable as data.
// The trap is letting a check itself throw on a missing value, so every check
// must tolerate undefined and simply return false for it.

// ---- CODE ----
const userFieldRules = [
  {
    field: "name",
    message: "name must be a non-empty string",
    isValid: (value) => typeof value === "string" && value.trim() !== "",
  },
  {
    field: "age",
    message: "age must be a whole number of 18 or more",
    isValid: (value) => Number.isInteger(value) && value >= 18,
  },
  {
    field: "email",
    message: "email must contain an @ sign",
    isValid: (value) => typeof value === "string" && value.includes("@"),
  },
  {
    field: "country",
    message: "country must be a two letter code",
    isValid: (value) => typeof value === "string" && /^[A-Z]{2}$/.test(value),
  },
];

function validateUser(candidateUser) {
  return userFieldRules
    .filter((rule) => !rule.isValid(candidateUser[rule.field]))
    .map((rule) => `${rule.field}: ${rule.message}`);
}

const completeUser = { name: "Maya", age: 24, email: "maya@example.com", country: "IN" };
const brokenUser = { name: "", age: 17.5, email: "maya.example.com" };

console.log("rules in the table:", userFieldRules.length);
console.log("complete user problems:", validateUser(completeUser).length);
console.log("broken user problems:", validateUser(brokenUser).length);
for (const problem of validateUser(brokenUser)) {
  console.log("  -", problem);
}
console.log("missing country reported?", validateUser(brokenUser).some((line) => line.startsWith("country")));

// ---- OUTPUT ----
// rules in the table: 4
// complete user problems: 0
// broken user problems: 4
//   - name: name must be a non-empty string
//   - age: age must be a whole number of 18 or more
//   - email: email must contain an @ sign
//   - country: country must be a two letter code
// missing country reported? true

// ---- ANSWER ----
// A rules table turns validation into data plus one loop, so a new field costs
// one row and every check still runs against the same candidate object.
