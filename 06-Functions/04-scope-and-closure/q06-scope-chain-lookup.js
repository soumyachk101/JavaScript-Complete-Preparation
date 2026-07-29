/* =============================================================
   06-Functions / 04-scope-and-closure / Q06
   ============================================================= */

// ---- QUESTION ----
// How does the JavaScript engine walk the scope chain to find a variable, and what happens when it is nowhere?

// ---- BEKKHA (Bangla) ----
// Variable khujte engine age nijer scope dekhe, na pele ek step baire jay, tarpor abar baire - eta i scope chain.
// Ekbar match pele thamiye dey, tai kacher scope er variable jito jay.
// Pura chain e na pele ReferenceError: x is not defined.
// Common bug: typo kora naam ("userNmae") - engine chain e khuje na peye crash kore, ar tumi bhabo data ashe ni.
// Mone rakho: lookup shudhu baire jay, kokhono bhitore dhukey na.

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

// ---- UTTOR (short answer) ----
// Engine bhitor theke baire scope chain dhore khoje, prothom match nay, kichu na pele ReferenceError dey.
