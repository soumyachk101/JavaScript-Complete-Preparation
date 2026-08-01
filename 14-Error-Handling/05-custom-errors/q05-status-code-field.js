/* =============================================================
   14-Error-Handling / 05-custom-errors / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you attach an extra field such as an HTTP statusCode to a custom
// error so the caller can react without parsing the message?

// ---- EXPLANATION ----
// After super(message) you own `this`, so any extra property you assign becomes
// part of the error: this.statusCode = 404 is all it takes.
// The caller then reads error.statusCode, which is a number it can compare,
// instead of running a regular expression over English text that may change.
// The trap: only errors you built have the field, so always default it
// (error.statusCode ?? 500) when the error might come from somewhere else.

// ---- CODE ----
class HttpError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "HttpError";
    this.statusCode = statusCode;
  }
}

function fetchProfile(profileId) {
  if (profileId === "missing") throw new HttpError("profile not found", 404);
  if (profileId === "locked") throw new HttpError("profile is locked", 403);
  return { id: profileId, displayName: "Ada" };
}

function describeFailure(profileId) {
  try {
    const profile = fetchProfile(profileId);
    return "ok: " + profile.displayName;
  } catch (error) {
    const statusCode = error.statusCode ?? 500;
    return "status " + statusCode + " -> " + error.message;
  }
}

console.log(describeFailure("42"));
console.log(describeFailure("missing"));
console.log(describeFailure("locked"));

try {
  fetchProfile("missing");
} catch (error) {
  console.log("name        :", error.name);
  console.log("statusCode  :", error.statusCode);
  console.log("retryable?  :", error.statusCode >= 500);
}

const errorWithoutField = new Error("something else failed");
console.log("missing field defaults to:", errorWithoutField.statusCode ?? 500);

// ---- OUTPUT ----
// ok: Ada
// status 404 -> profile not found
// status 403 -> profile is locked
// name        : HttpError
// statusCode  : 404
// retryable?  : false
// missing field defaults to: 500

// ---- ANSWER ----
// Assign extra data after super(message) - this.statusCode = 404 - and callers
// branch on the field, defaulting it when the error came from elsewhere.
