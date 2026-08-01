/* =============================================================
   03-Operators / 03-comparison / Q11
   ============================================================= */

// ---- QUESTION ----
// Why is "0" == false true while "0" alone is truthy in an if?

// ---- EXPLANATION ----
// These are two different mechanisms and they disagree.
// == converts both sides to numbers: false becomes 0, "0" becomes 0, so they are
// equal.
// An if statement instead asks for TRUTHINESS, and the only falsy string is the
// empty string - "0" has length 1, so it is truthy.
// So "0" is simultaneously "equal to false" and "treated as true", which is
// exactly why == and implicit truthiness checks on strings are dangerous.

// ---- CODE ----
console.log('"0" == false   :', "0" == false);
console.log('"0" === false  :', "0" === false);
console.log('Boolean("0")   :', Boolean("0"));

if ("0") {
  console.log('if ("0") -> branch taken, because "0" is truthy');
}

const stringsToCheck = ["0", "", "false", " ", "abc"];
for (const currentString of stringsToCheck) {
  console.log(
    JSON.stringify(currentString).padEnd(9),
    "| == false:", String(currentString == false).padEnd(5),
    "| truthy:", String(Boolean(currentString)).padEnd(5),
    "| Number():", Number(currentString)
  );
}

// Real bug: a "0" answer from a form is stored but treated as absent.
const answerFromForm = "0";
console.log("wrong: !answerFromForm      ->", !answerFromForm);
console.log("wrong: answerFromForm == false ->", answerFromForm == false);
console.log("right: answerFromForm === '' ->", answerFromForm === "");

// ---- OUTPUT ----
// "0" == false   : true
// "0" === false  : false
// Boolean("0")   : true
// if ("0") -> branch taken, because "0" is truthy
// "0"       | == false: true  | truthy: true  | Number(): 0
// ""        | == false: true  | truthy: false | Number(): 0
// "false"   | == false: false | truthy: true  | Number(): NaN
// " "       | == false: true  | truthy: true  | Number(): 0
// "abc"     | == false: false | truthy: true  | Number(): NaN
// wrong: !answerFromForm      -> false
// wrong: answerFromForm == false -> true
// right: answerFromForm === '' -> false

// ---- ANSWER ----
// "0" == false because both convert to 0, but "0" is a non-empty string so it is
// truthy - never mix the two tests.
