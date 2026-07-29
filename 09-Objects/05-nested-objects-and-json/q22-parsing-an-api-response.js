/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you safely parse and read an API-style JSON response?

// ---- EXPLANATION ----
// A response body arrives as text, so you parse it inside try/catch because a
// server can return HTML or an error page instead of JSON.
// After parsing, treat every optional section with ?. and ?? rather than
// assuming the shape, since fields go missing between API versions.
// Real-world use: exactly what happens after await response.text().
// The common trap: parsing succeeds for valid JSON that is still the wrong
// shape, so a successful parse is not the same as valid data.

// ---- CODE ----
const responseBody =
  '{"status":"ok","data":{"user":{"id":7,"name":"Meera","roles":["admin"]},"page":{"total":1}}}';

function readResponse(rawText) {
  try {
    const parsed = JSON.parse(rawText);
    return { ok: true, payload: parsed };
  } catch (parseError) {
    return { ok: false, reason: parseError.name };
  }
}

const goodResult = readResponse(responseBody);
console.log("parse ok =", goodResult.ok);
console.log("user name =", goodResult.payload.data?.user?.name ?? "unknown");
console.log("first role =", goodResult.payload.data?.user?.roles?.[0] ?? "none");
console.log("missing section =", goodResult.payload.data?.billing?.plan ?? "free");

const htmlErrorPage = "<html>502 Bad Gateway</html>";
console.log("bad body =", readResponse(htmlErrorPage));

const wrongShape = readResponse('{"status":"ok"}');
console.log("parsed but empty =", wrongShape.ok, "| user =", wrongShape.payload.data?.user?.name ?? "unknown");

// ---- OUTPUT ----
// parse ok = true
// user name = Meera
// first role = admin
// missing section = free
// bad body = { ok: false, reason: 'SyntaxError' }
// parsed but empty = true | user = unknown

// ---- ANSWER ----
// Parse inside try/catch, then read optional fields with ?. and ?? — a
// successful parse only proves the text was JSON, not that the shape is right.
