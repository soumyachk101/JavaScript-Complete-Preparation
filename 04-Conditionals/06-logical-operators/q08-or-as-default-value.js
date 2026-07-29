/* =============================================================
   04-Conditionals / 06-logical-operators / Q08
   ============================================================= */

// ---- QUESTION ----
// How is the `||` operator used to supply a default value when a variable is
// missing or empty?

// ---- BEKKHA (Bangla) ----
// value || defaultValue -> value truthy hole value, na hole default.
// Karon || bam pash falsy hole dan pash-er value return kore.
// Undefined, null, khali string - shob khetre default-e chole jabe.
// Ei pattern chhoto ar poripaṭi, kintu 0 ba "" niye trap ache (porer question).

// ---- CODE ----
function greetUser(userName) {
  const displayName = userName || "Guest";
  return "Hello, " + displayName;
}

console.log(greetUser("Soumya"));
console.log(greetUser(undefined));
console.log(greetUser(null));
console.log(greetUser(""));

const settingsFromServer = { theme: undefined, language: "bn" };
const theme = settingsFromServer.theme || "light";
const language = settingsFromServer.language || "en";
console.log("theme    =", theme);
console.log("language =", language);

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// value || default -> value falsy hole default value pao.
// Missing setting ba khali input-e fallback dewar shohoj upay.
