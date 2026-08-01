/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you upgrade safeJsonParse so the caller can tell a real failure from
// a successfully parsed falsy value?

// ---- EXPLANATION ----
// A single fallback value hides the reason for the failure. Returning a small
// record { ok, value, error } makes the outcome explicit: ok says which branch
// ran, value is only meaningful when ok is true, error only when ok is false.
// Store your own short message rather than the engine message, because the
// exact wording of a parse failure changes between JavaScript engines.

// ---- CODE ----
function safeJsonParse(rawText) {
  try {
    return { ok: true, value: JSON.parse(rawText), error: null };
  } catch (parseError) {
    return { ok: false, value: null, error: parseError.name };
  }
}

const parseOutcomes = [
  safeJsonParse('{"id":7}'),
  safeJsonParse("null"),
  safeJsonParse("{oops}"),
];

for (const outcome of parseOutcomes) {
  console.log("ok:", outcome.ok, "| value:", outcome.value, "| error:", outcome.error);
}

const firstOutcome = parseOutcomes[0];
console.log("id from the good parse:", firstOutcome.ok ? firstOutcome.value.id : "n/a");
console.log("null parsed but ok is still:", parseOutcomes[1].ok);
console.log("failure reported as:", parseOutcomes[2].error);

// ---- OUTPUT ----
// ok: true | value: { id: 7 } | error: null
// ok: true | value: null | error: null
// ok: false | value: null | error: SyntaxError
// id from the good parse: 7
// null parsed but ok is still: true
// failure reported as: SyntaxError

// ---- ANSWER ----
// Returning { ok, value, error } separates "parsed to null" from "failed to
// parse", which a single fallback value can never express.
