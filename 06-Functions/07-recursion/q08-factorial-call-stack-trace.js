/* =============================================================
   06-Functions / 07-recursion / Q08
   ============================================================= */

// ---- QUESTION ----
// Trace the call stack of a recursive factorial by logging every entry and exit with indentation.

// ---- BEKKHA (Bangla) ----
// Prottek call er suru te ENTER ar sesh e EXIT print korle stack ta chokhe dekha jay.
// depthLevel diye indent banai, tai jotoi vitore jai totoi dane sore jay.
// Lokkho koro: sob ENTER age hoy, tarpor sob EXIT ulto order e hoy (LIFO).
// WHY: multiply ta ferar pothe hoy, tai chhoto call er result age lage.
// Common bug: depthLevel barate bhule jaowa -> indentation flat, trace bojha jay na.

// ---- CODE ----
function factorialTraced(currentNumber, depthLevel) {
  const indentSpace = "  ".repeat(depthLevel);
  console.log(indentSpace + "ENTER factorialTraced(" + currentNumber + ")");

  if (currentNumber <= 1) {
    console.log(indentSpace + "EXIT  factorialTraced(" + currentNumber + ") returns 1");
    return 1;
  }

  const smallerResult = factorialTraced(currentNumber - 1, depthLevel + 1);
  const finalResult = currentNumber * smallerResult;
  console.log(indentSpace + "EXIT  factorialTraced(" + currentNumber + ") returns " + finalResult);
  return finalResult;
}

console.log("answer = " + factorialTraced(4, 0));

// ---- OUTPUT ----
// ENTER factorialTraced(4)
//   ENTER factorialTraced(3)
//     ENTER factorialTraced(2)
//       ENTER factorialTraced(1)
//       EXIT  factorialTraced(1) returns 1
//     EXIT  factorialTraced(2) returns 2
//   EXIT  factorialTraced(3) returns 6
// EXIT  factorialTraced(4) returns 24
// answer = 24

// ---- UTTOR (short answer) ----
// ENTER gulo niche namte thake, EXIT gulo ulto order e upore othe (LIFO stack).
// Multiply ferar pothe hoy, tai sob theke vitorer call age return kore.
