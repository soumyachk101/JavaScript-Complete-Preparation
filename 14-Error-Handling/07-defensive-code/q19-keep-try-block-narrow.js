/* =============================================================
   14-Error-Handling / 07-defensive-code / Q19
   ============================================================= */

// ---- QUESTION ----
// Why wrap only the one risky line in try/catch instead of the whole
// function body?

// ---- EXPLANATION ----
// A wide try block catches errors from EVERY line inside it, not just the
// risky one - so a bug in an unrelated line further down gets silently
// treated as "the same failure" as the risky operation, and the catch block's
// handling (and message) may not even apply to it.
// A narrow try block around just the risky line means the catch is only ever
// reached for the failure it was actually written to handle, and any other
// bug in the function surfaces as its own, unmasked error.
// The trap: a wide try block can also swallow a genuine programming mistake
// (a typo'd variable name) as if it were the expected, recoverable failure.

// ---- CODE ----
function parseSettingWide(rawText) {
  try {
    console.log("about to parse settings");
    const parsedSettings = JSON.parse(rawText); // the only risky line
    const settingsSummary = describeSettinks(parsedSettings); // typo bug: wrong function name
    return settingsSummary;
  } catch (error) {
    // this reports "invalid settings" even for the unrelated typo bug above
    console.log("wide catch says:", "invalid settings -", error.message);
  }
}

function parseSettingNarrow(rawText) {
  console.log("about to parse settings");
  let parsedSettings;
  try {
    parsedSettings = JSON.parse(rawText); // narrow: only this line is guarded
  } catch (error) {
    console.log("narrow catch says: invalid settings -", error.message);
    return null;
  }
  // a typo bug here would now surface as its own real, unmasked error
  return `settings ok: ${JSON.stringify(parsedSettings)}`;
}

parseSettingWide('{"mode":"dark"}'); // masks a real ReferenceError as "invalid settings"
console.log(parseSettingNarrow('{"mode":"dark"}'));
parseSettingNarrow("{not valid}");

// ---- OUTPUT ----
// about to parse settings
// wide catch says: invalid settings - describeSettinks is not defined
// about to parse settings
// settings ok: {"mode":"dark"}
// about to parse settings
// narrow catch says: invalid settings - Expected property name or '}' in JSON at position 1 (line 1 column 2)

// ---- ANSWER ----
// A narrow try block guards only the risky line, so an unrelated bug further
// down surfaces as its own error instead of being mislabeled by the catch.
