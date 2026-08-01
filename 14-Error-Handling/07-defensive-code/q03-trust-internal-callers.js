/* =============================================================
   14-Error-Handling / 07-defensive-code / Q03
   ============================================================= */

// ---- QUESTION ----
// Should every single function validate its arguments, or is it enough to
// validate the ones that face the outside world?

// ---- EXPLANATION ----
// Draw a line: functions that receive data from users, files or the network are
// the public boundary and must validate.
// Functions behind that line are called only by your own code, so they may
// trust their inputs and stay tiny.
// The trap is forgetting the line exists: if a private helper is later called
// directly with raw data, its missing guard produces quiet nonsense such as
// NaN instead of a loud error.

// ---- CODE ----
// Private helper - trusts its caller, no validation.
function formatCentsAsUsd(amountInCents) {
  return "$" + (amountInCents / 100).toFixed(2);
}

// Public boundary - never trusts what the API handed us.
function renderPriceFromApi(rawPriceFromApi) {
  if (!Number.isFinite(rawPriceFromApi) || rawPriceFromApi < 0) {
    return "price unavailable";
  }
  return formatCentsAsUsd(Math.round(rawPriceFromApi * 100));
}

const rawPricesFromApi = [19.99, "12.50", null, -4, 0];
for (const rawPrice of rawPricesFromApi) {
  console.log("api value", JSON.stringify(rawPrice), "->", renderPriceFromApi(rawPrice));
}

// What happens if someone skips the boundary and calls the helper directly.
console.log("helper called with raw text  :", formatCentsAsUsd("12.50"));
console.log("helper called with undefined :", formatCentsAsUsd(undefined));

// ---- OUTPUT ----
// api value 19.99 -> $19.99
// api value "12.50" -> price unavailable
// api value null -> price unavailable
// api value -4 -> price unavailable
// api value 0 -> $0.00
// helper called with raw text  : $0.13
// helper called with undefined : $NaN

// ---- ANSWER ----
// Validate at the public boundary and let internal helpers trust their callers;
// just remember that skipping the boundary turns bad input into silent NaN.
