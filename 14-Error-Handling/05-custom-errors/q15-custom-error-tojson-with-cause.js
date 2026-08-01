/* =============================================================
   14-Error-Handling / 05-custom-errors / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you extend `toJSON` so a logged error also shows the lower-level
// cause that triggered it, instead of just its own fields?

// ---- EXPLANATION ----
// When a custom error wraps a lower-level error via `cause`, a naive
// `toJSON` that only returns `{ name, message }` throws that context away in
// the logs - exactly the information that explains WHY the higher-level
// error happened.
// Including a `cause` field in `toJSON` (recursively serialising it if it is
// itself an Error) keeps the full story in one JSON blob instead of two
// separate, hard-to-correlate log lines.
// The trap: naively doing `JSON.stringify(error.cause)` on a plain Error cause
// still gives `{}` for the same reason as Q14 - normalise it to a plain object
// first.

// ---- CODE ----
function errorToPlainObject(error) {
  if (!(error instanceof Error)) return error;
  return { name: error.name, message: error.message };
}

class ReportGenerationError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = "ReportGenerationError";
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      cause: errorToPlainObject(this.cause),
    };
  }
}

function loadReportData() {
  throw new Error("network timeout while fetching report rows");
}

try {
  try {
    loadReportData();
  } catch (lowLevelError) {
    throw new ReportGenerationError("failed to generate monthly report", { cause: lowLevelError });
  }
} catch (error) {
  console.log(JSON.stringify(error));
}

// ---- OUTPUT ----
// {"name":"ReportGenerationError","message":"failed to generate monthly report","cause":{"name":"Error","message":"network timeout while fetching report rows"}}

// ---- ANSWER ----
// Include a serialised `cause` inside toJSON so the logged error keeps the
// full chain of "what happened and why", not just its own top-level fields.
