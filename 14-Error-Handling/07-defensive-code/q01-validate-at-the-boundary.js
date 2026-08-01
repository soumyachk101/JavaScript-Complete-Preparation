/* =============================================================
   14-Error-Handling / 07-defensive-code / Q01
   ============================================================= */

// ---- QUESTION ----
// Where should validation of untrusted input live: at the boundary where the
// data first arrives, or deep inside the helpers that eventually use it?

// ---- EXPLANATION ----
// Validate once, at the edge, where the raw data enters your program.
// After that single gate, every inner helper can assume a clean shape and stay
// short and readable.
// If you push the checks deep inside instead, every helper repeats the same
// test, and the thrown error points at some inner line far away from the real
// culprit, which is the request that should never have been accepted.

// ---- CODE ----
function parseSignupRequest(rawRequestBody) {
  if (typeof rawRequestBody !== "object" || rawRequestBody === null) {
    throw new TypeError("signup body must be an object");
  }
  const { email, ageInYears } = rawRequestBody;
  if (typeof email !== "string" || !email.includes("@")) {
    throw new TypeError("signup email must contain @");
  }
  if (!Number.isInteger(ageInYears) || ageInYears < 0) {
    throw new RangeError("signup age must be a non-negative whole number");
  }
  return { email, ageInYears };
}

// This helper is called only after the boundary check, so it trusts its input.
function describeSignup(validatedSignup) {
  return validatedSignup.email + " is " + validatedSignup.ageInYears;
}

const incomingRequestBodies = [
  { email: "ada@example.com", ageInYears: 36 },
  { email: "missing-at-sign", ageInYears: 20 },
  { email: "bob@example.com", ageInYears: -3 },
  "not an object at all",
];

for (const requestBody of incomingRequestBodies) {
  try {
    const validatedSignup = parseSignupRequest(requestBody);
    console.log("accepted:", describeSignup(validatedSignup));
  } catch (error) {
    console.log("rejected at boundary:", error.name, "-", error.message);
  }
}

// ---- OUTPUT ----
// accepted: ada@example.com is 36
// rejected at boundary: TypeError - signup email must contain @
// rejected at boundary: RangeError - signup age must be a non-negative whole number
// rejected at boundary: TypeError - signup body must be an object

// ---- ANSWER ----
// Check untrusted data once at the entry point; inner helpers then work with a
// shape they can trust instead of re-checking it everywhere.
