/* =============================================================
   03-Operators / 02-assignment / Q11
   ============================================================= */

// ---- QUESTION ----
// How does object destructuring assignment work?

// ---- EXPLANATION ----
// Object destructuring matches by KEY NAME, not position, so order in the
// pattern is irrelevant.
// A missing key yields undefined instead of throwing, which makes it safe for
// optional fields.
// ...rest collects the remaining own enumerable properties into a new object -
// handy for stripping a field before logging.
// Assigning to already declared variables requires wrapping parentheses,
// otherwise the { is parsed as the start of a block.

// ---- CODE ----
const userRecord = {
  userName: "ada",
  emailAddress: "ada@example.com",
  passwordHash: "secret-hash",
  loginCount: 12,
};

const { emailAddress, userName } = userRecord;
console.log("name:", userName, "| email:", emailAddress);

// Missing keys are undefined, not an error.
const { phoneNumber } = userRecord;
console.log("missing key:", phoneNumber);

// Rest strips a field out.
const { passwordHash, ...safeToLog } = userRecord;
console.log("safe to log:", JSON.stringify(safeToLog));
console.log("hash captured separately:", passwordHash.slice(0, 6) + "...");

// Assigning into existing variables needs parentheses.
let currentTheme = "light";
let currentLanguage = "en";
({ theme: currentTheme, language: currentLanguage } = { theme: "dark", language: "fr" });
console.log("theme:", currentTheme, "| language:", currentLanguage);

// Destructuring a function parameter is the most common real use.
function describeUser({ userName: nameToShow, loginCount: visits }) {
  return nameToShow + " has logged in " + visits + " times";
}
console.log(describeUser(userRecord));

// ---- OUTPUT ----
// name: ada | email: ada@example.com
// missing key: undefined
// safe to log: {"userName":"ada","emailAddress":"ada@example.com","loginCount":12}
// hash captured separately: secret...
// theme: dark | language: fr
// ada has logged in 12 times

// ---- ANSWER ----
// Object destructuring pulls values out by key name, gives undefined for missing
// keys, and needs parentheses when assigning to existing variables.
