/* =============================================================
   08-Strings / 08-practice-problems / Q11
   ============================================================= */

// ---- QUESTION ----
// Write a function that builds an object mapping each character of a string
// to the number of times it appears, ignoring spaces.

// ---- EXPLANATION ----
// Start with an empty object, then increment the count for each character in a loop.
// The first time a character is seen, its count is undefined, so use the
// pattern (frequencyMap[char] || 0) + 1.
// Trap: logging the object directly prints it in a nested way, so
// JSON.stringify is used here to keep the output on one line.

// ---- CODE ----
function buildCharacterFrequency(inputText) {
  const frequencyMap = {};

  for (const currentCharacter of inputText) {
    if (currentCharacter === " ") {
      continue;
    }
    frequencyMap[currentCharacter] = (frequencyMap[currentCharacter] || 0) + 1;
  }
  return frequencyMap;
}

console.log("Test 1 (hello):", JSON.stringify(buildCharacterFrequency("hello")));
console.log("Test 2 (aab bcc):", JSON.stringify(buildCharacterFrequency("aab bcc")));
console.log("Test 3 (javascript):", JSON.stringify(buildCharacterFrequency("javascript")));

// ---- OUTPUT ----
// Test 1 (hello): {"h":1,"e":1,"l":2,"o":1}
// Test 2 (aab bcc): {"a":2,"b":2,"c":2}
// Test 3 (javascript): {"j":1,"a":2,"v":1,"s":1,"c":1,"r":1,"i":1,"p":1,"t":1}

// ---- ANSWER ----
// Keep counts in an object with (map[char] || 0) + 1; skip spaces.
