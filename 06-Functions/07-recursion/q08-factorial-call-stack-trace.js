/* =============================================================
   06-Functions / 07-recursion / Q08
   ============================================================= */

// ---- QUESTION ----
// Trace the call stack of a recursive factorial by logging every entry and exit with indentation.

// ---- EXPLANATION ----
// Printing ENTER at the start and EXIT at the end of every call makes the stack visible.
// depthLevel builds the indentation, so the deeper it goes the more it shifts right.
// Notice: all ENTERs happen first, then all EXITs happen in reverse order (LIFO).
// WHY: the multiplication happens on the way back, so the smaller call's result is needed first.
// Common bug: forgetting to increase depthLevel -> flat indentation, the trace becomes unreadable.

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

// ---- ANSWER ----
// ENTERs go down one by one, EXITs come back up in reverse order (LIFO stack).
// Multiplication happens on the way back, so the innermost call returns first.
