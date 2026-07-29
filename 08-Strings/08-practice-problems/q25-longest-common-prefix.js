/* =============================================================
   08-Strings / 08-practice-problems / Q25
   ============================================================= */

// ---- QUESTION ----
// Write a function that returns the longest common prefix shared by every
// string in an array.

// ---- EXPLANATION ----
// Start by assuming the first string is the whole prefix, then compare it with
// each remaining string and shorten it until that string starts with it.
// startsWith plus slice keeps the shrinking loop short and readable.
// Trap 1: an empty array has no first string to start from, so return "" before
// touching index 0.
// Trap 2: when the strings share nothing the prefix shrinks all the way to "",
// which is the correct answer and not an error.

// ---- CODE ----
function longestCommonPrefix(stringList) {
  if (stringList.length === 0) {
    return "";
  }
  let commonPrefix = stringList[0];

  for (const currentString of stringList) {
    while (!currentString.startsWith(commonPrefix)) {
      commonPrefix = commonPrefix.slice(0, -1);
      if (commonPrefix === "") {
        return "";
      }
    }
  }
  return commonPrefix;
}

console.log("Test 1:", JSON.stringify(longestCommonPrefix(["flower", "flow", "flight"])));
console.log("Test 2:", JSON.stringify(longestCommonPrefix(["dog", "racecar", "car"])));
console.log("Test 3:", JSON.stringify(longestCommonPrefix([])));

// ---- OUTPUT ----
// Test 1: "fl"
// Test 2: ""
// Test 3: ""

// ---- ANSWER ----
// Seed the prefix with the first string and slice a character off until every
// other string startsWith it; empty array and no shared start both give "".
