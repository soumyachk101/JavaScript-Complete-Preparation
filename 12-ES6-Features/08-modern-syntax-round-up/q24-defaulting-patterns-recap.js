/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q24
   ============================================================= */

// ---- QUESTION ----
// How do `value || fallback`, `value ?? fallback`, and a manual
// `if (value === undefined || value === null)` check compare across the
// same set of input values, including a falsy-but-valid value like `0`?

// ---- EXPLANATION ----
// This recaps q02's `??` vs `||` distinction and adds the fully manual
// equivalent. `||` falls back on ANY falsy value. `??` and the manual
// undefined/null check both fall back ONLY on null/undefined - they are
// functionally equivalent to each other. All three patterns agree when the
// value is genuinely missing (`undefined`/`null`), but `||` alone diverges
// once the input is a valid-but-falsy value such as `0`, `""`, or `false`.

// ---- CODE ----
function defaultWithOr(value, fallback) {
  return value || fallback;
}

function defaultWithNullish(value, fallback) {
  return value ?? fallback;
}

function defaultWithManualCheck(value, fallback) {
  if (value === undefined || value === null) {
    return fallback;
  }
  return value;
}

const inputValues = [undefined, null, 0, "", false, "actual value"];
const fallbackValue = "DEFAULT";

for (const inputValue of inputValues) {
  const orResult = defaultWithOr(inputValue, fallbackValue);
  const nullishResult = defaultWithNullish(inputValue, fallbackValue);
  const manualResult = defaultWithManualCheck(inputValue, fallbackValue);
  const nullishAndManualAgree = nullishResult === manualResult;

  console.log(
    `input = ${JSON.stringify(inputValue)} -> || : ${JSON.stringify(
      orResult
    )}, ?? : ${JSON.stringify(nullishResult)}, manual : ${JSON.stringify(
      manualResult
    )}, ?? matches manual? ${nullishAndManualAgree}`
  );
}

// ---- OUTPUT ----
// input = undefined -> || : "DEFAULT", ?? : "DEFAULT", manual : "DEFAULT", ?? matches manual? true
// input = null -> || : "DEFAULT", ?? : "DEFAULT", manual : "DEFAULT", ?? matches manual? true
// input = 0 -> || : "DEFAULT", ?? : 0, manual : 0, ?? matches manual? true
// input = "" -> || : "DEFAULT", ?? : "", manual : "", ?? matches manual? true
// input = false -> || : "DEFAULT", ?? : false, manual : false, ?? matches manual? true
// input = "actual value" -> || : "actual value", ?? : "actual value", manual : "actual value", ?? matches manual? true

// ---- ANSWER ----
// `??` and the manual null/undefined check always agree with each other;
// `||` only matches them for undefined/null and diverges for 0, "", or false.
