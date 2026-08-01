/* =============================================================
   14-Error-Handling / 07-defensive-code / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you give a setting a default value while still honouring a deliberate
// 0, "" or false from the caller?

// ---- EXPLANATION ----
// `??` is the nullish coalescing operator: it falls back only when the left
// side is null or undefined.
// Every other value, including 0, the empty string and false, is passed through
// untouched, which is exactly what "the user chose this on purpose" means.
// The trap is reaching for `||` out of habit, because `||` also replaces those
// three perfectly valid values.

// ---- CODE ----
function resolveRetrySettings(userSettings) {
  return {
    retryCount: userSettings.retryCount ?? 3,
    logPrefix: userSettings.logPrefix ?? "job",
    verbose: userSettings.verbose ?? true,
  };
}

const deliberateSettings = { retryCount: 0, logPrefix: "", verbose: false };
const emptySettings = {};

console.log("deliberate:", resolveRetrySettings(deliberateSettings));
console.log("empty     :", resolveRetrySettings(emptySettings));
console.log("null is nullish     :", null ?? "fallback");
console.log("zero is not nullish :", 0 ?? "fallback");
console.log("empty text is not nullish:", JSON.stringify("" ?? "fallback"));

// ---- OUTPUT ----
// deliberate: { retryCount: 0, logPrefix: '', verbose: false }
// empty     : { retryCount: 3, logPrefix: 'job', verbose: true }
// null is nullish     : fallback
// zero is not nullish : 0
// empty text is not nullish: ""

// ---- ANSWER ----
// `??` fills in a default only for null and undefined, so a deliberate 0, "" or
// false from the caller survives.
