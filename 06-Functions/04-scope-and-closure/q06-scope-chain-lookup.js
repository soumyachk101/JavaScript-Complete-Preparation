/* =============================================================
   06-Functions / 04-scope-and-closure / Q06
   ============================================================= */

// ---- QUESTION ----
// How does the JavaScript engine walk the scope chain to find a variable, and what happens when it is nowhere?

// ---- EXPLANATION ----
// To find a variable, the engine first checks its own scope, then steps one level out, then further out - this is the scope chain.
// It stops at the first match, so the nearest scope's variable wins.
// If it's not found in the entire chain, it gives ReferenceError: x is not defined.
// Common bug: a typo in a name ("userNmae") - the engine can't find it in the
// chain and crashes, and you think no data came through.
// Remember: lookup only goes outward, never inward.

// ---- CODE ----
const level1Value = "level-1 (file scope)";

function levelTwo() {
  const level2Value = "level-2";

  function levelThree() {
    const level3Value = "level-3";

    function levelFour() {
      console.log("levelFour has no variable of its own, so it searches outwards");
      console.log("found in levelThree ->", level3Value);
      console.log("found in levelTwo ->", level2Value);
      console.log("found in file scope ->", level1Value);

      try {
        console.log(missingConfigValue);
      } catch (error) {
        console.log("not found anywhere ->", error.message);
      }
    }

    levelFour();
  }

  levelThree();
}

levelTwo();

const searchTerm = "outer term";

function innerWins() {
  const searchTerm = "inner term";
  console.log("nearest scope wins ->", searchTerm);
}

innerWins();
console.log("outer still unchanged ->", searchTerm);

// ---- OUTPUT ----
// levelFour has no variable of its own, so it searches outwards
// found in levelThree -> level-3
// found in levelTwo -> level-2
// found in file scope -> level-1 (file scope)
// not found anywhere -> missingConfigValue is not defined
// nearest scope wins -> inner term
// outer still unchanged -> outer term

// ---- ANSWER ----
// The engine walks the scope chain from inner to outer, takes the first match, and throws a ReferenceError if nothing is found.
