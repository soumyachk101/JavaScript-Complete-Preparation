/* =============================================================
   14-Error-Handling / 07-defensive-code / Q17
   ============================================================= */

// ---- QUESTION ----
// What is wrong with an empty `catch {}` block, even if the code technically
// keeps running without crashing?

// ---- EXPLANATION ----
// An empty catch block makes the failure disappear completely: no log, no
// metric, nothing - the program behaves as if everything succeeded even
// though it did not.
// This is the hardest kind of bug to track down, because there is no trail at
// all leading back to the moment things went wrong; someone has to notice the
// SYMPTOM much later and work backwards with no evidence.
// The trap: "the app did not crash" is not the same as "the app worked" -
// always leave at least a log line, even in a catch block you truly cannot
// recover from.

// ---- CODE ----
function readOptionalSetting(rawValue) {
  let parsedSetting;
  try {
    parsedSetting = JSON.parse(rawValue);
  } catch {
    // silently swallowed: nothing is logged, the caller cannot tell this failed
  }
  return parsedSetting;
}

function readOptionalSettingLoudly(rawValue) {
  let parsedSetting;
  try {
    parsedSetting = JSON.parse(rawValue);
  } catch (error) {
    console.log(`readOptionalSettingLoudly: ignoring invalid setting (${error.message})`);
  }
  return parsedSetting;
}

console.log("silent version returns:", readOptionalSetting("{bad json}"));
console.log("no trace of the failure was ever logged above");

console.log("loud version returns  :", readOptionalSettingLoudly("{bad json}"));

// ---- OUTPUT ----
// silent version returns: undefined
// no trace of the failure was ever logged above
// readOptionalSettingLoudly: ignoring invalid setting (Expected property name or '}' in JSON at position 1 (line 1 column 2))
// loud version returns  : undefined

// ---- ANSWER ----
// An empty catch hides the failure entirely; always log at least a line so
// the failure leaves a trace, even when you deliberately choose to recover.
