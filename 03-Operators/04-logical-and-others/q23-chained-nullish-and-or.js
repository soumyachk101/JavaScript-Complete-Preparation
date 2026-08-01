/* =============================================================
   03-Operators / 04-logical-and-others / Q23
   ============================================================= */

// ---- QUESTION ----
// How do chained ?? and chained || behave with more than two sources, and how
// do you combine them safely?

// ---- EXPLANATION ----
// "a ?? b ?? c ?? d" and "a || b || c || d" both scan left to right and stop at
// the first accepted value - ?? accepts anything except null/undefined, || accepts
// anything truthy.
// Chaining the SAME operator many times is fully legal with no parentheses
// needed, unlike mixing ?? with || or && which requires them.
// A realistic settings lookup often needs both: use ?? to fall through several
// possibly-missing sources, then a final || only where a specific falsy value
// (like an empty string) should also be treated as "no value".

// ---- CODE ----
const userPreferenceTheme = undefined;
const organizationDefaultTheme = null;
const systemTheme = "light";
const hardCodedFallback = "dark";

const resolvedTheme = userPreferenceTheme ?? organizationDefaultTheme ?? systemTheme ?? hardCodedFallback;
console.log("resolved theme (?? chain):", resolvedTheme);

const firstSource = "";
const secondSource = "";
const thirdSource = "found it";
console.log("|| chain skips every falsy source:", firstSource || secondSource || thirdSource);
console.log("?? chain keeps the first empty string:", firstSource ?? secondSource ?? thirdSource);

// Combining both, with required parentheses since they are different operators.
const configuredLimit = null;
const cachedLimit = "";        // explicitly blank, should also be treated as missing
const builtInLimit = 100;
const combined = (configuredLimit ?? cachedLimit) || builtInLimit;
console.log("(?? then ||) combined result:", combined);

// ---- OUTPUT ----
// resolved theme (?? chain): light
// || chain skips every falsy source: found it
// ?? chain keeps the first empty string: 
// (?? then ||) combined result: 100

// ---- ANSWER ----
// Chaining the same operator (?? or ||) many times needs no parentheses and
// stops at the first accepted value; combining the two operators still does.
