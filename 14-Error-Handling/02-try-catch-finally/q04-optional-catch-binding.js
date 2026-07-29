/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you write a catch block when you do not care about the error value?

// ---- EXPLANATION ----
// Modern JavaScript allows optional catch binding: catch { } with no
// parameter and no parentheses at all.
// Use it when the only thing you need is the fact that something failed,
// such as a validity check that returns true or false.
// The trap: it is easy to reach for the empty catch everywhere and end up
// silently swallowing errors you actually needed to see.

// ---- CODE ----
function isValidJson(candidateText) {
  try {
    JSON.parse(candidateText);
    return true;
  } catch {
    return false;
  }
}

const samples = ['{"ok":true}', "[1,2,3]", "{broken", "12abc"];
for (const sample of samples) {
  console.log("valid JSON?", isValidJson(sample), "<-", sample);
}

function describeParseFailure(candidateText) {
  try {
    JSON.parse(candidateText);
    return "parsed fine";
  } catch (error) {
    return "failed with " + error.name;
  }
}

console.log("when you do need details:", describeParseFailure("{broken"));

// ---- OUTPUT ----
// valid JSON? true <- {"ok":true}
// valid JSON? true <- [1,2,3]
// valid JSON? false <- {broken
// valid JSON? false <- 12abc
// when you do need details: failed with SyntaxError

// ---- ANSWER ----
// catch { } without a binding is the clean form when the error value is not
// used; keep catch (error) whenever you need to report what went wrong.
