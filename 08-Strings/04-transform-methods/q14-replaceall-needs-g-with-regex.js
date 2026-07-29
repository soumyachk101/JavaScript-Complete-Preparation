/* =============================================================
   08-Strings / 04-transform-methods / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens when you pass a regex WITHOUT the /g flag to replaceAll()?

// ---- EXPLANATION ----
// replaceAll() throws a TypeError if the pattern is a non-global regex.
// The language refuses because "replace all" and "match once" contradict
// each other, so it fails loudly instead of quietly replacing one match.
// Adding the /g flag makes the same call work perfectly.
// Trap: the identical regex passed to replace() does NOT throw — it just
// replaces the first match — so the two methods behave very differently.

// ---- CODE ----
const repeatedText = "red car, red bike, red bus";
const nonGlobalPattern = /red/;
const globalPattern = /red/g;

try {
  console.log(repeatedText.replaceAll(nonGlobalPattern, "blue"));
} catch (patternError) {
  console.log("caught type ->", patternError.constructor.name);
  console.log("caught text ->", patternError.message);
}

console.log("replaceAll with g ->", repeatedText.replaceAll(globalPattern, "blue"));
console.log("replace without g ->", repeatedText.replace(nonGlobalPattern, "blue"));

// ---- OUTPUT ----
// caught type -> TypeError
// caught text -> String.prototype.replaceAll called with a non-global RegExp argument
// replaceAll with g -> blue car, blue bike, blue bus
// replace without g -> blue car, red bike, red bus

// ---- ANSWER ----
// replaceAll() demands a global regex and throws a TypeError otherwise,
// while replace() accepts the same non-global regex and swaps one match.
