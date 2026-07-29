/* =============================================================
   04-Conditionals / 06-logical-operators / Q08
   ============================================================= */

// ---- QUESTION ----
// How is the `||` operator used to supply a default value when a variable is
// missing or empty?

// ---- EXPLANATION ----
// `value || defaultValue` -> if value is truthy, use value, otherwise use the default.
// Because if ||'s left side is falsy, it returns the right side's value.
// Undefined, null, an empty string - in every case it falls to the default.
// This pattern is short and neat, but there's a trap with 0 or "" (next question).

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
// Hello, Soumya
// Hello, Guest
// Hello, Guest
// Hello, Guest
// theme    = light
// language = bn

// ---- ANSWER ----
// value || default -> gives the default value when value is falsy.
// A simple way to give a fallback for a missing setting or empty input.
